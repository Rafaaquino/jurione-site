import { LegalLayout } from "@/components/landing/LegalLayout";
import { LEGAL_UPDATED } from "@/config/legal";
import { COMPANY, SITE_CONTACT } from "@/config/site";

const LGPD = () => {
  const privacyEmail = SITE_CONTACT.privacyEmail;
  const dpoEmail = SITE_CONTACT.dpoEmail;

  return (
    <LegalLayout title="Conformidade com a LGPD" lastUpdated={LEGAL_UPDATED}>
      <section id="compromisso">
        <h2>1. Nosso compromisso</h2>
        <p>
          A {COMPANY.brand} (nome empresarial: {COMPANY.legalName}, {COMPANY.legalForm}, CNPJ {COMPANY.cnpj}), que
          desenvolve, mantém e opera o {COMPANY.product}, trata dados pessoais em conformidade com a Lei Geral de Proteção
          de Dados (Lei nº 13.709/2018). Esta página resume como cumprimos a lei. Os detalhes sobre quais dados tratamos,
          com quem os compartilhamos e por quanto tempo os guardamos estão na{" "}
          <a href="/politica-privacidade">Política de Privacidade</a>, que é a referência para esses pontos, e as regras
          contratuais, nos <a href="/termos-uso">Termos de Uso</a>.
        </p>
      </section>

      <section id="papeis">
        <h2>2. Controlador e operador</h2>
        <p>
          Somos <strong>controladora</strong> dos dados de cadastro, cobrança, segurança e uso da plataforma e do site, e
          dos contatos comerciais. Somos <strong>operadora</strong> dos dados de clientes, partes e processos que os
          escritórios inserem na plataforma: nesse caso o escritório é o controlador e decide sobre o tratamento, e nós o
          executamos conforme as instruções dele (Termos de Uso, Cláusula 13). Se você é cliente de um escritório, fale
          primeiro com ele sobre os dados do seu processo.
        </p>
      </section>

      <section id="bases-legais">
        <h2>3. Bases legais</h2>
        <p>
          Tratamos dados pessoais com base na execução de contrato, no cumprimento de obrigação legal, no legítimo interesse
          (segurança, prevenção a fraudes, diagnóstico e melhoria do serviço), no exercício regular de direitos e, para
          cookies de estatística e de publicidade e para comunicações de marketing, no consentimento. A relação completa,
          por finalidade, está na <a href="/politica-privacidade#finalidades">Seção 4 da Política de Privacidade</a>.
        </p>
      </section>

      <section id="direitos">
        <h2>4. Direitos dos titulares</h2>
        <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
        <ul>
          <li><strong>Confirmação e acesso:</strong> saber se tratamos seus dados e acessá-los, com informações sobre a origem, os critérios e a duração do tratamento;</li>
          <li><strong>Correção:</strong> de dados incompletos, inexatos ou desatualizados;</li>
          <li><strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários, excessivos ou tratados em desconformidade com a lei;</li>
          <li><strong>Portabilidade:</strong> receber seus dados em formato estruturado, para transferi-los a outro fornecedor;</li>
          <li><strong>Eliminação:</strong> dos dados tratados com base no seu consentimento, salvo quando a lei exigir a guarda;</li>
          <li><strong>Informação sobre compartilhamento:</strong> saber com quais entidades públicas e privadas compartilhamos os dados;</li>
          <li><strong>Informação sobre o consentimento:</strong> saber que pode não consentir e quais as consequências da recusa;</li>
          <li><strong>Revogação do consentimento:</strong> a qualquer momento, sem afetar o tratamento já realizado;</li>
          <li><strong>Oposição:</strong> ao tratamento feito com base em legítimo interesse, quando houver descumprimento da lei;</li>
          <li><strong>Revisão de decisões automatizadas:</strong> pedir a revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses (art. 20).</li>
        </ul>
      </section>

      <section id="exercicio">
        <h2>5. Como exercer seus direitos</h2>
        <ul>
          <li>
            <strong>Pela plataforma:</strong> nas configurações da conta, é possível visualizar e corrigir seus dados, exportá-los
            e solicitar a exclusão da conta.
          </li>
          <li>
            <strong>Por e-mail:</strong> <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>, indicando o direito que
            deseja exercer.
          </li>
        </ul>
        <p>
          <strong>Prazos.</strong> Respondemos imediatamente à confirmação da existência de tratamento e ao acesso em formato
          simplificado e, se você pedir a declaração completa, em até 15 (quinze) dias (art. 19 da LGPD). Os demais pedidos
          são atendidos no menor prazo possível. Podemos pedir informações para confirmar a sua identidade, e o atendimento é
          gratuito.
        </p>
      </section>

      <section id="seguranca">
        <h2>6. Medidas de segurança</h2>
        <p>
          Adotamos medidas técnicas e administrativas para proteger os dados, como criptografia em trânsito e de credenciais
          sensíveis, autenticação com cookies HttpOnly, controle de acesso por permissões, isolamento lógico entre
          escritórios, registros de auditoria, limites de tentativas de acesso, monitoramento de erros e testes de
          segurança. A lista completa está na <a href="/politica-privacidade#seguranca">Seção 9 da Política de Privacidade</a>.
        </p>
      </section>

      <section id="compartilhamento">
        <h2>7. Compartilhamento e transferência internacional</h2>
        <p>
          Compartilhamos dados apenas com fornecedores necessários à operação e com autoridades quando a lei exigir. A lista
          dos fornecedores, com a finalidade e os dados de cada um, inclusive os de gravação de sessão e monitoramento de
          erros, está na <a href="/politica-privacidade#compartilhamento">Seção 5 da Política de Privacidade</a>. Alguns
          deles tratam dados fora do Brasil, e adotamos os mecanismos do art. 33 da LGPD, como as cláusulas-padrão
          contratuais aprovadas pela ANPD (Resolução CD/ANPD nº 19/2024), quando aplicável.
        </p>
      </section>

      <section id="retencao">
        <h2>8. Retenção</h2>
        <p>
          Guardamos os dados apenas pelo tempo necessário para as finalidades informadas ou exigido por lei, e depois os
          eliminamos ou anonimizamos. Os prazos estão na{" "}
          <a href="/politica-privacidade#retencao">Seção 10 da Política de Privacidade</a>.
        </p>
      </section>

      <section id="incidentes">
        <h2>9. Incidentes de segurança</h2>
        <p>Em caso de incidente que possa acarretar risco ou dano relevante aos titulares:</p>
        <ul>
          <li>adotamos de imediato as medidas para contê-lo e corrigi-lo;</li>
          <li>
            quando formos a controladora, comunicamos a ANPD e os titulares afetados no prazo do regulamento da ANPD
            (Resolução CD/ANPD nº 15/2024: 3 dias úteis a partir da ciência de que o incidente afetou dados pessoais);
          </li>
          <li>quando formos a operadora, avisamos o escritório controlador, para que ele cumpra suas obrigações;</li>
          <li>documentamos o incidente e as medidas adotadas.</li>
        </ul>
      </section>

      <section id="encarregado">
        <h2>10. Encarregado pelo tratamento de dados pessoais</h2>
        <p>
          O encarregado (DPO) é o titular da {COMPANY.brand}, identificado na Seção 1, e atua como canal de comunicação entre
          a controladora, os titulares e a ANPD. Contato: <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a>.
        </p>
      </section>

      <section id="cookies">
        <h2>11. Cookies</h2>
        <p>
          Cookies de estatística e de publicidade só são usados com o seu consentimento, que você pode dar, recusar ou
          retirar a qualquer momento em &ldquo;Preferências de cookies&rdquo;, no rodapé do site. Os detalhes estão na{" "}
          <a href="/politica-privacidade#cookies">Seção 8 da Política de Privacidade</a>.
        </p>
      </section>

      <section id="reclamacoes">
        <h2>12. Reclamações</h2>
        <p>
          Se você considera que o tratamento dos seus dados viola a LGPD, pode reclamar diretamente à{" "}
          <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
            Autoridade Nacional de Proteção de Dados (ANPD)
          </a>
          , sem prejuízo de procurar antes o nosso canal: <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>.
        </p>
      </section>

      <section id="legislacao">
        <h2>13. Legislação aplicável</h2>
        <ul>
          <li>Lei Geral de Proteção de Dados (Lei nº 13.709/2018);</li>
          <li>Marco Civil da Internet (Lei nº 12.965/2014) e seu regulamento (Decreto nº 8.771/2016);</li>
          <li>Código de Defesa do Consumidor (Lei nº 8.078/1990), quando aplicável;</li>
          <li>Regulamentos da ANPD, em especial as Resoluções CD/ANPD nº 2/2022 (agentes de pequeno porte), nº 15/2024 (incidentes de segurança) e nº 19/2024 (transferência internacional).</li>
        </ul>
      </section>

      <section id="alteracoes">
        <h2>14. Alterações</h2>
        <p>
          Podemos atualizar esta página. Alterações relevantes serão comunicadas por e-mail ou pela plataforma, e a data da
          última atualização consta no início do documento.
        </p>
      </section>
    </LegalLayout>
  );
};

export default LGPD;
