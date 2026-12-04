import { NEW_AXES, VALUES_LIST } from '../src/data/dimensionsMap.js';

const MODEL = 'gemini-3.8-flash';
const AXIS_IDS = Object.keys(NEW_AXES);
const ALLOWED_VALUES = new Map(VALUES_LIST.map((value) => [value.id, value.text]));
const PRAGMATISM_LEVELS = ['Ideologicamente Consistente', 'Pragmático Moderado', 'Flexível/Contextual', 'Altamente Pragmático'];

function normalizeProfile(profile) {
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) return null;
  if (!profile.dimensions || typeof profile.dimensions !== 'object' || Array.isArray(profile.dimensions)) return null;
  if (!Array.isArray(profile.values) || profile.values.length > VALUES_LIST.length) return null;
  if (!profile.values.every((value) => typeof value === 'string' && ALLOWED_VALUES.has(value))) return null;
  if (!Number.isInteger(profile.pragmatismScore) || profile.pragmatismScore < 0 || profile.pragmatismScore > 100) return null;

  const dimensions = {};
  for (const id of AXIS_IDS) {
    const score = profile.dimensions[id];
    if (!Number.isInteger(score) || score < 0 || score > 100) return null;
    dimensions[id] = {
      name: NEW_AXES[id].name,
      score,
      left: NEW_AXES[id].left,
      right: NEW_AXES[id].right
    };
  }

  const pragmatismLevel = PRAGMATISM_LEVELS.find((level) => level === profile.pragmatismLevel);

  return {
    dimensions,
    values: profile.values.map((id) => ALLOWED_VALUES.get(id)),
    pragmatismScore: profile.pragmatismScore,
    pragmatismLevel: pragmatismLevel || 'Não informado'
  };
}

export async function generateQuizInsight(profile, apiKey) {
  const normalizedProfile = normalizeProfile(profile);
  if (!normalizedProfile) {
    return { status: 400, body: { error: 'Os dados enviados para análise são inválidos.' } };
  }
  if (!apiKey) {
    return { status: 503, body: { error: 'Integração não configurada. Defina GEMINI_API_KEY no arquivo .env.' } };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{
              text: [
                'Você é o assistente de interpretação do Quizpolis, um quiz educativo de posições políticas multidimensionais.',
                'Os eixos usam uma escala de 0 a 100: 0 representa o polo descrito em "left", 50 é o ponto intermediário e 100 representa o polo descrito em "right".',
                'Descreva tendências e combinações sem julgamento, sem atribuir partido ou identidade política definitiva e sem inferir características pessoais.',
                'Não trate posições diferentes entre eixos como erro ou incoerência automática. Use apenas os dados fornecidos e não invente causas, respostas ou fatos.',
                'Responda em português brasileiro, com linguagem acessível e concisa, usando os títulos "Leitura geral", "Combinações entre eixos" e "Limites desta leitura".'
              ].join(' ')
            }]
          },
          contents: [{
            parts: [{
              text: `Interprete este resumo do resultado do usuário:\n${JSON.stringify(normalizedProfile)}`
            }]
          }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600
          }
        }),
        signal: controller.signal
      }
    );
  } catch (error) {
    if (error.name === 'AbortError') {
      return { status: 504, body: { error: 'O Gemini demorou para responder. Tente novamente.' } };
    }
    console.error('Gemini request failed:', error.name, error.message);
    return { status: 502, body: { error: 'Não foi possível conectar ao Gemini. Tente novamente.' } };
  } finally {
    clearTimeout(timeout);
  }

  let geminiResponse;
  try {
    geminiResponse = await response.json();
  } catch (error) {
    return { status: 502, body: { error: 'O Gemini retornou uma resposta inválida. Tente novamente.' } };
  }

  if (!response.ok) {
    if (response.status === 429) {
      return { status: 429, body: { error: 'O limite de solicitações do Gemini foi atingido. Tente novamente mais tarde.' } };
    }
    if (response.status === 503) {
      return { status: 503, body: { error: 'O Gemini está temporariamente sobrecarregado. Tente novamente em instantes.' } };
    }
    return { status: 502, body: { error: 'O Gemini não conseguiu gerar a análise. Tente novamente mais tarde.' } };
  }

  const insight = geminiResponse.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();

  if (!insight) {
    return { status: 502, body: { error: 'O Gemini não retornou uma análise. Tente novamente.' } };
  }

  return { status: 200, body: { insight } };
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  const result = await generateQuizInsight(request.body, process.env.GEMINI_API_KEY);
  return response.status(result.status).json(result.body);
}
