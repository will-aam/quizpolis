import React from 'react';

export const EXPLANATIONS = {
  6: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        Essa frase é mais uma <strong>afirmação</strong> sobre política econômica, e provavelmente quer que você <strong>concorde ou discorde</strong> dela. Vou explicar por partes.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que é recessão econômica?</h3>
        <p>Recessão é quando a economia <strong>encolhe</strong>: as pessoas consomem menos, as empresas vendem menos, produzem menos, contratam menos e o desemprego aumenta. É um ciclo vicioso: menos consumo → menos produção → menos empregos → menos consumo.</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que é déficit público?</h3>
        <p>Déficit público acontece quando o <strong>governo gasta mais do que arrecada</strong> em impostos. Para cobrir essa diferença, ele precisa <strong>pegar dinheiro emprestado</strong> (emitir dívida pública).</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que a frase está dizendo?</h3>
        <blockquote className="border-l-4 border-indigo-500 pl-4 py-2 bg-indigo-950/30 rounded-r-lg italic">
          "Em uma recessão, o governo deveria aceitar temporariamente um aumento do déficit para estimular a atividade econômica."
        </blockquote>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>O governo <strong>gastaria mais</strong> (ou cortaria impostos) mesmo sem ter dinheiro sobrando;</li>
          <li>Isso aumentaria o <strong>déficit</strong> e a <strong>dívida pública</strong>;</li>
          <li>Mas o objetivo seria <strong>aquecer a economia</strong>: gerar empregos, renda e consumo;</li>
          <li>E isso seria <strong>temporário</strong> — só durante a recessão.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que alguém defenderia isso?</h3>
        <p>É a ideia de que, em uma recessão, <strong>ninguém está gastando</strong> (empresas e famílias estão com medo). Então o <strong>governo entra como comprador de última instância</strong>:</p>
        <ul className="list-disc pl-5 space-y-1 mt-1">
          <li>Contrata pessoas;</li>
          <li>Faz obras públicas;</li>
          <li>Dá auxílios;</li>
          <li>Corta impostos.</li>
        </ul>
        <p className="mt-2">Assim, o dinheiro volta a circular, as empresas voltam a produzir e a economia se recupera. Quando a economia melhorar, o governo reduz os gastos e paga a dívida.</p>
        <p className="text-emerald-400/80 italic mt-2">Isso é basicamente o que diz o economista <strong>John Maynard Keynes</strong>: em recessão, o governo deve gastar para compensar a queda do setor privado.</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que alguém discordaria?</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Aumentar o déficit <strong>aumenta a dívida pública</strong>, que alguém vai ter que pagar depois (mais impostos ou inflação);</li>
          <li>Pode gerar <strong>desconfiança dos investidores</strong>, fazendo o dólar subir, os juros aumentarem e a situação piorar;</li>
          <li>O governo pode <strong>gastar mal</strong> (corrupção, obras inúteis), sem estimular de verdade a economia;</li>
          <li>Melhor seria <strong>cortar gastos</strong> e <strong>equilibrar as contas</strong>, para recuperar a confiança e atrair investimentos.</li>
        </ul>
        <p className="text-emerald-400/80 italic mt-2">Essa é a visão mais <strong>liberal/ortodoxa</strong>: primeiro ajusta as contas, depois a economia cresce sozinha.</p>
      </div>

      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left border-collapse border border-slate-700">
          <thead>
            <tr className="bg-slate-800 text-indigo-300 text-xs uppercase tracking-wider">
              <th className="p-3 border border-slate-700">A favor (intervencionista/Keynesiano)</th>
              <th className="p-3 border border-slate-700">Contra (liberal/ortodoxo)</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr>
              <td className="p-3 border border-slate-700">Governo deve gastar em recessão</td>
              <td className="p-3 border border-slate-700">Governo deve cortar gastos em recessão</td>
            </tr>
            <tr>
              <td className="p-3 border border-slate-700">Déficit temporário é aceitável</td>
              <td className="p-3 border border-slate-700">Déficit é sempre ruim</td>
            </tr>
            <tr>
              <td className="p-3 border border-slate-700">Estimula consumo e emprego</td>
              <td className="p-3 border border-slate-700">Gera dívida, inflação e desconfiança</td>
            </tr>
            <tr>
              <td className="p-3 border border-slate-700">Interesse: sair da crise rápido</td>
              <td className="p-3 border border-slate-700">Interesse: equilíbrio fiscal</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-4 pt-6 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base mb-3">Como você pode responder:</h3>
        
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se concorda:</span>
          <p className="italic text-slate-400">"Sim, em recessão o governo deve aceitar um déficit temporário para estimular a economia, porque o setor privado está retraído e alguém precisa gastar para reativar a produção e o emprego."</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se discorda:</span>
          <p className="italic text-slate-400">"Não, aumentar o déficit só agrava a dívida pública e a desconfiança. O governo deve cortar gastos e equilibrar as contas para a economia se recuperar de forma sustentável."</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se fica no meio-termo:</span>
          <p className="italic text-slate-400">"Depende do tamanho da recessão e da situação fiscal do país. Um estímulo temporário pode ser útil, mas precisa ser bem direcionado e acompanhado de um plano de ajuste depois."</p>
        </div>
      </div>
    </div>
  ),
  39: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        A frase pergunta se proteger certos valores importantes para a vida em sociedade pode justificar
        algumas regras que limitam escolhas individuais. Ela não diz que qualquer valor da maioria deve
        automaticamente se sobrepor à liberdade de alguém.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Que valores podem estar em jogo?</h3>
        <p>
          Podem ser valores como segurança, dignidade, direitos humanos, proteção de crianças e pessoas
          vulneráveis, ou preservação de patrimônios culturais. Isso não se refere necessariamente a valores
          religiosos ou às opiniões de uma maioria.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Exemplos de limites</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>A liberdade de expressão existe, mas a lei pode limitar ameaças ou incitação à violência;</li>
          <li>Regras podem restringir certas decisões de responsáveis para proteger crianças;</li>
          <li>Normas podem limitar atividades que coloquem outras pessoas em risco;</li>
          <li>Regras de preservação podem restringir mudanças em um patrimônio histórico.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Qual é o conflito?</h3>
        <p>
          Uma posição dá mais peso à liberdade de cada pessoa, mesmo quando sua escolha contraria valores
          sociais importantes. Outra entende que, em algumas situações, proteger direitos ou o bem-estar
          coletivo pode justificar limites. A discussão também envolve quem define esses valores e como evitar
          que restrições sejam excessivas ou discriminatórias.
        </p>
      </div>

      <div className="bg-indigo-950/30 border-l-4 border-indigo-500 pl-4 py-3 rounded-r-lg">
        <p>
          A pergunta não afirma que liberdade e valores coletivos sejam sempre incompatíveis. Ela quer saber
          em quais situações, e até que ponto, você considera legítimo limitar uma escolha individual.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se aceita algumas restrições:</span>
          <p className="italic text-slate-400">
            “Alguns valores, como proteger pessoas de danos, podem justificar limites, desde que sejam
            necessários e proporcionais.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se prioriza a liberdade individual:</span>
          <p className="italic text-slate-400">
            “Valores sociais, especialmente os de uma maioria, não devem ser usados facilmente para restringir
            escolhas pessoais.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se depende do caso:</span>
          <p className="italic text-slate-400">
            “Um limite pode ser válido quando evita um dano concreto ou protege direitos, mas precisa ser
            justificado e não maior do que o necessário.”
          </p>
        </div>
      </div>
    </div>
  ),
  T6: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        Esse cenário compara formas diferentes de lidar com dois problemas ao mesmo tempo: a dívida pública
        está alta e a infraestrutura precisa de melhorias. As opções B e C buscam investir, mas usam fontes de
        financiamento e níveis de controle diferentes.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">A. Cortar gastos e adiar investimentos</h3>
        <p>
          O governo prioriza conter a dívida e evita novos investimentos por enquanto. Isso pode ajudar no
          equilíbrio fiscal, mas também pode deixar a infraestrutura precária por mais tempo e adiar possíveis
          ganhos de produtividade.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">B. Fazer concessões privadas</h3>
        <p>
          O governo concede a uma empresa o direito e a responsabilidade de investir ou operar certos serviços,
          conforme um contrato. Isso pode atrair capital privado sem o mesmo aumento direto da dívida pública.
          Exemplos incluem rodovias, ferrovias, portos e saneamento.
        </p>
        <p>
          Não é dinheiro gratuito: o custo pode aparecer em tarifas pagas pelos usuários ou em compromissos
          previstos no contrato. O resultado depende das regras, da fiscalização e de o projeto também atender
          necessidades que talvez não sejam muito lucrativas.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">C. Aumentar a dívida para investir</h3>
        <p>
          O governo toma empréstimos para financiar obras e projetos públicos. Isso pode permitir investimento
          mais rápido e maior controle público sobre as prioridades, mas aumenta a dívida e os juros que poderão
          pesar nos orçamentos futuros.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que B e C parecem próximas?</h3>
        <p>
          As duas procuram melhorar a infraestrutura; a diferença principal é quem financia, quem assume os
          riscos e quem controla a execução. Na prática, um país pode combinar concessões para alguns projetos
          com investimento público em outros. O cenário pede que você escolha qual caminho priorizaria.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode escolher:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se escolher concessões (B):</span>
          <p className="italic text-slate-400">
            “Prefiro atrair investimento privado para obras viáveis, com contratos e fiscalização que protejam
            o interesse público.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se escolher dívida pública (C):</span>
          <p className="italic text-slate-400">
            “Investimentos urgentes podem justificar mais dívida quando os benefícios futuros forem importantes
            e o custo puder ser administrado.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se ainda estiver entre as duas:</span>
          <p className="italic text-slate-400">
            “Considere se prefere limitar o aumento direto da dívida recorrendo a contratos privados, ou manter
            maior controle público mesmo assumindo novos empréstimos.”
          </p>
        </div>
      </div>
    </div>
  ),
  18: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        Em palavras simples, a frase pergunta se a privacidade das pessoas deve limitar o quanto o governo pode vigiar.
        Ela não diz necessariamente que toda vigilância deve ser proibida.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que é vigilância do Estado?</h3>
        <p>
          É o uso de ferramentas para observar ou rastrear pessoas, como câmeras com reconhecimento facial,
          localização de celulares, monitoramento de mensagens ou acompanhamento de atividades na internet.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que significa “limites significativos”?</h3>
        <p>
          Significa que a vigilância não deveria ser usada sem motivo ou sem controle. Por exemplo, pode exigir
          uma finalidade legítima, autorização legal, fiscalização independente e limites sobre quais dados são
          coletados e por quanto tempo são guardados.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que alguém concordaria?</h3>
        <p>
          Porque a vigilância ampla pode invadir a vida privada, atingir pessoas sem suspeita e permitir abusos
          ou vazamentos de dados. A segurança pública não deveria eliminar a privacidade sem justificativa.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que alguém discordaria?</h3>
        <p>
          Porque certas tecnologias podem ajudar a investigar crimes ou localizar pessoas desaparecidas.
          Alguém pode aceitar um uso mais amplo quando acredita que ele melhora a segurança e há regras adequadas.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se concorda:</span>
          <p className="italic text-slate-400">
            “A vigilância pode ser útil em situações justificadas, mas precisa de limites legais e fiscalização para proteger a privacidade.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se discorda:</span>
          <p className="italic text-slate-400">
            “O Estado deve ter mais liberdade para usar essas tecnologias quando elas forem importantes para prevenir ou investigar crimes.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se depende:</span>
          <p className="italic text-slate-400">
            “Depende da tecnologia, do risco envolvido, da finalidade e de quem fiscaliza o uso dos dados.”
          </p>
        </div>
      </div>
    </div>
  ),
  23: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        “Participação do setor privado” significa dar mais espaço para empresas ou organizações privadas
        oferecerem serviços, recursos ou apoio na educação. A frase defende isso quando houver melhora na
        eficiência ou nos resultados.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Como isso poderia acontecer?</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Escolas particulares oferecendo mais vagas;</li>
          <li>Empresas ajudando com tecnologia, manutenção ou administração de escolas públicas;</li>
          <li>O governo contratando sistemas de ensino, materiais didáticos ou plataformas digitais;</li>
          <li>Parcerias público-privadas para oferecer certos serviços educacionais.</li>
        </ul>
      </div>

      <div className="bg-indigo-950/30 border-l-4 border-indigo-500 pl-4 py-3 rounded-r-lg">
        <p>
          Isso não significa necessariamente privatizar as escolas públicas. Uma escola pode continuar pública
          e receber serviços ou apoio de uma empresa privada.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Qual é o debate?</h3>
        <p>
          Quem concorda pode acreditar que a concorrência, a inovação ou a especialização das empresas melhora
          o ensino e o uso dos recursos. Quem discorda pode se preocupar com desigualdade de acesso, prioridade
          ao lucro ou menor controle público. O resultado depende de como as parcerias são planejadas e fiscalizadas.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se concorda:</span>
          <p className="italic text-slate-400">
            “Empresas e organizações privadas podem contribuir com soluções e serviços, desde que isso melhore
            a educação e seja bem acompanhado.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se discorda:</span>
          <p className="italic text-slate-400">
            “A educação deve ficar principalmente sob responsabilidade pública, para garantir acesso igual e
            evitar que o lucro tenha prioridade sobre os estudantes.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se depende:</span>
          <p className="italic text-slate-400">
            “Parcerias podem ajudar em algumas áreas, mas precisam de regras claras, fiscalização e garantia de
            que todos os estudantes sejam atendidos.”
          </p>
        </div>
      </div>
    </div>
  ),
  26: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        Você entendeu bem: a frase coloca duas prioridades em contraste, mas não afirma que uma deve ser
        abandonada. Ela pergunta qual delas deve orientar principalmente a política educacional.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Igualdade de oportunidades</h3>
        <p>
          É garantir condições justas para aprender, independentemente da renda ou da origem do aluno. Isso pode
          incluir escolas de qualidade, bons professores, materiais, alimentação e apoio extra para quem enfrenta
          mais obstáculos. Não é apenas oferecer exatamente a mesma coisa para todos.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Igualdade de resultados</h3>
        <p>
          É procurar reduzir diferenças importantes no que os alunos conseguem aprender e alcançar. Não quer
          dizer que todos precisam tirar a mesma nota ou aprender no mesmo ritmo: pode significar oferecer reforço
          e acompanhamento para que ninguém fique para trás.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que parecem estar em oposição?</h3>
        <p>
          A frase sugere uma escolha de prioridade: garantir condições justas de partida, mesmo que os resultados
          finais sejam diferentes, ou dar mais peso a políticas que também reduzam as diferenças de desempenho.
          Na prática, uma política pode buscar as duas coisas: criar oportunidades reais e intervir quando houver
          desigualdades evitáveis.
        </p>
      </div>

      <div className="bg-indigo-950/30 border-l-4 border-indigo-500 pl-4 py-3 rounded-r-lg">
        <p>
          Se você considera as duas importantes, pode marcar uma posição intermediária. A pergunta quer saber
          qual deve ter mais peso, não se a outra deixa de ter valor.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se prioriza oportunidades:</span>
          <p className="italic text-slate-400">
            “O principal é garantir condições justas para todos aprenderem; os resultados podem variar, embora
            a escola deva apoiar quem precisar.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se prioriza reduzir diferenças nos resultados:</span>
          <p className="italic text-slate-400">
            “Além de oferecer oportunidades, a política deve agir para diminuir diferenças de aprendizagem e
            evitar que alguns alunos fiquem para trás.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se considera as duas igualmente importantes:</span>
          <p className="italic text-slate-400">
            “É preciso garantir oportunidades justas e também oferecer apoio para reduzir desigualdades
            importantes nos resultados.”
          </p>
        </div>
      </div>
    </div>
  ),
  30: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        A pergunta é sobre como o governo deve dividir recursos de saúde quando o orçamento é limitado. Ela
        compara investir para evitar doenças com atender pessoas que já precisam de tratamento agora.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">O que é prevenção?</h3>
        <p>
          São ações para evitar doenças ou identificá-las cedo: vacinação, exames preventivos, campanhas de
          saúde, saneamento e acompanhamento médico.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">E tratamento imediato?</h3>
        <p>
          São os cuidados para quem já está doente ou precisa de atendimento urgente, como medicamentos,
          cirurgias, pronto atendimento, hospitais e UTIs.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Qual é a escolha apresentada?</h3>
        <p>
          Imagine, apenas como exemplo, que há um orçamento fixo. Colocar mais recursos em prevenção pode
          deixar menos disponíveis para alguns tratamentos imediatos. A frase pergunta se você ainda priorizaria
          a prevenção nesse cenário. Não diz que tratamento deve deixar de existir: destaca uma disputa de
          prioridade quando não dá para financiar tudo ao mesmo tempo.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que as pessoas podem pensar diferente?</h3>
        <p>
          Quem prioriza prevenção pode considerar que evitar doenças reduz sofrimento e necessidade de
          tratamentos no futuro. Quem prioriza o atendimento imediato pode entender que pessoas doentes agora
          não podem esperar. Na prática, a decisão depende das necessidades da população, da urgência e da
          eficácia de cada programa.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se prioriza prevenção:</span>
          <p className="italic text-slate-400">
            “Vale investir mais em prevenção, mesmo com recursos mais apertados para tratamentos imediatos,
            porque evitar doenças também protege a saúde no longo prazo.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se prioriza tratamento imediato:</span>
          <p className="italic text-slate-400">
            “O atendimento de quem já está doente ou em risco deve receber prioridade; a prevenção não deve
            reduzir cuidados urgentes essenciais.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se depende:</span>
          <p className="italic text-slate-400">
            “É importante financiar prevenção e tratamento; a divisão deve considerar a urgência, as necessidades
            locais e o que funciona melhor.”
          </p>
        </div>
      </div>
    </div>
  ),
  31: (
    <div className="space-y-5 text-slate-300 text-sm leading-relaxed">
      <p>
        Em palavras simples, a frase pergunta até que ponto a liberdade de cada pessoa sobre a própria saúde
        deve limitar as regras e exigências que o governo pode impor.
      </p>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Um exemplo de autonomia individual</h3>
        <p>
          Uma pessoa adulta pode buscar uma decisão ou tratamento relacionado ao próprio corpo, como um
          procedimento estético ou um cuidado de afirmação de gênero. A ideia de autonomia é que o Estado não
          deveria decidir tudo pela pessoa. Ainda assim, procedimentos de saúde podem ter critérios clínicos,
          exigências de consentimento informado e regras de segurança.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Por que o Estado também cria regras?</h3>
        <p>
          Regras podem proteger pacientes contra práticas inseguras e, em algumas situações, reduzir riscos
          para outras pessoas — por exemplo, durante uma emergência de saúde pública. O debate é sobre quando
          essas medidas são justificadas e até onde podem limitar escolhas pessoais.
        </p>
      </div>

      <div className="bg-indigo-950/30 border-l-4 border-indigo-500 pl-4 py-3 rounded-r-lg">
        <p>
          Defender a liberdade individual não significa necessariamente querer um Estado ausente da saúde.
          A pergunta trata dos limites da imposição estatal, não de acabar com serviços de saúde ou com toda
          regulamentação.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-indigo-400 font-bold text-base">Qual é o conflito?</h3>
        <p>
          Uma posição dá mais peso à autonomia e à decisão informada de cada pessoa. Outra aceita mais
          intervenção do Estado quando ela protege a saúde pública, a segurança ou pessoas vulneráveis.
          Também é possível apoiar a autonomia e, ao mesmo tempo, aceitar regras proporcionais e justificadas.
        </p>
      </div>

      <div className="space-y-4 pt-5 border-t border-slate-800">
        <h3 className="text-indigo-400 font-bold text-base">Como você pode responder:</h3>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-emerald-400">Se prioriza a liberdade individual:</span>
          <p className="italic text-slate-400">
            “As pessoas devem ter bastante autonomia para decidir sobre a própria saúde, com informação e
            segurança, e o Estado só deve impor limites em situações justificadas.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-rose-400">Se aceita mais intervenção estatal:</span>
          <p className="italic text-slate-400">
            “O Estado deve poder impor algumas medidas de saúde quando isso for necessário para proteger a
            população ou evitar danos relevantes.”
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <span className="font-bold text-amber-400">Se depende:</span>
          <p className="italic text-slate-400">
            “A autonomia deve ser respeitada, mas limites podem ser justificáveis conforme o risco, as evidências
            e os efeitos sobre outras pessoas.”
          </p>
        </div>
      </div>
    </div>
  )
};
