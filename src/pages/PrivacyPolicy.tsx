import { LegalLayout } from "@/components/landing/LegalLayout";
import { LEGAL_UPDATED, RETENTION, SUBPROCESSORS } from "@/config/legal";
import { COMPANY, SITE_CONTACT } from "@/config/site";

const LEGAL_BASES = [
  {
    purpose: "Criar e manter a conta, autenticar o acesso e prestar o serviço contratado",
    basis: "Execução de contrato (art. 7º, V)",
  },
  {
    purpose: "Cobrança, pagamentos e obrigações fiscais",
    basis: "Execução de contrato (art. 7º, V) e cumprimento de obrigação legal (art. 7º, II)",
  },
  {
    purpose: "Segurança, prevenção a fraudes e abusos e registros de acesso",
    basis: "Legítimo interesse (art. 7º, IX) e cumprimento de obrigação legal (art. 7º, II)",
  },
  {
    purpose: "Suporte, diagnóstico e melhoria da plataforma, inclusive gravação de sessão e monitoramento de erros",
    basis: "Legítimo interesse (art. 7º, IX)",
  },
  {
    purpose: "Comunicações sobre o serviço (avisos, cobrança, alterações)",
    basis: "Execução de contrato (art. 7º, V)",
  },
  {
    purpose: "Atender mensagens e solicitações enviadas pelo formulário de contato",
    basis: "Procedimentos preliminares relacionados a contrato (art. 7º, V) e legítimo interesse (art. 7º, IX)",
  },
  {
    purpose: "Comunicações comerciais e de marketing",
    basis:
      "Consentimento (art. 7º, I) e, para clientes, legítimo interesse (art. 7º, IX), com opção de descadastro em cada mensagem",
  },
  {
    purpose: "Cookies de estatística e de publicidade no site",
    basis: "Consentimento (art. 7º, I)",
  },
  {
    purpose: "Integrações opcionais, como o Google Calendar",
    basis: "Consentimento do usuário (art. 7º, I) e execução de contrato (art. 7º, V)",
  },
  {
    purpose: "Cumprir obrigações legais e exercer direitos em processos judiciais, administrativos ou arbitrais",
    basis: "Cumprimento de obrigação legal (art. 7º, II) e exercício regular de direitos (art. 7º, VI)",
  },
];

const PrivacyPolicy = () => {
  const privacyEmail = SITE_CONTACT.privacyEmail;
  const dpoEmail = SITE_CONTACT.dpoEmail;

  return (
    <LegalLayout title="Política de Privacidade" lastUpdated={LEGAL_UPDATED}>
      <section id="controlador">
        <h2>1. Quem é o controlador e como falar conosco</h2>
        <p>
          O {COMPANY.product} é desenvolvido, mantido e operado pela <strong>{COMPANY.brand}</strong> (nome empresarial:{" "}
          {COMPANY.legalName}, {COMPANY.legalForm}, nome fantasia {COMPANY.tradeName}), CNPJ{" "}
          <strong>{COMPANY.cnpj}</strong>, com sede cadastral em {COMPANY.seat} e endereço de atendimento em{" "}
          {COMPANY.serviceAddress}. É a controladora dos dados que a Seção 2 indica como tais.
        </p>
        <ul>
          <li>
            <strong>Canal de privacidade e do encarregado:</strong>{" "}
            <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>
          </li>
          <li>
            <strong>Encarregado pelo tratamento de dados pessoais (LGPD, art. 41):</strong> o titular da {COMPANY.brand},
            identificado acima, que atende pelo e-mail <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a> e é o canal de
            comunicação com os titulares e com a Autoridade Nacional de Proteção de Dados (ANPD).
          </li>
          <li>
            <strong>Formulário:</strong> <a href="/#contato">jurione.com.br/#contato</a>
          </li>
        </ul>
      </section>

      <section id="papeis">
        <h2>2. Nossos papéis: controladora e operadora</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Dados</th>
                <th>Quem decide sobre o tratamento</th>
                <th>Nosso papel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cadastro do Contratante e dos usuários, cobrança, segurança e uso da plataforma e do site, contatos comerciais, afiliados</td>
                <td>{COMPANY.brand}</td>
                <td>Controladora</td>
              </tr>
              <tr>
                <td>Dados de clientes do escritório, de partes e de processos, documentos e contratos inseridos na plataforma</td>
                <td>O Contratante (escritório, profissional ou empresa)</td>
                <td>Operadora, seguindo as instruções do Contratante (Termos de Uso, Cláusula 13)</td>
              </tr>
              <tr>
                <td>Dados de Clientes Finais que acessam o Portal e os aplicativos</td>
                <td>O Contratante, quanto ao que é compartilhado; a {COMPANY.brand}, quanto aos registros de segurança do acesso</td>
                <td>Operadora e, para os registros de segurança, controladora</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Se você é cliente de um escritório</strong> que usa o {COMPANY.product} e quer exercer direitos sobre os
          dados do seu processo, fale primeiro com o seu escritório, que é o controlador desses dados. Se nos procurar,
          encaminharemos o pedido a ele.
        </p>
      </section>

      <section id="dados">
        <h2>3. Dados que tratamos</h2>
        <h3>3.1. Contratantes e usuários</h3>
        <ul>
          <li>Nome completo, e-mail, telefone, CPF ou CNPJ, número de inscrição na OAB (para advogados) e foto de perfil (opcional);</li>
          <li>Endereço e data de nascimento, quando informados;</li>
          <li>Dados da empresa ou escritório: razão social ou nome fantasia, CNPJ, endereço comercial, contatos e logotipo;</li>
          <li>Credenciais de acesso. As senhas são guardadas de forma protegida (não em texto legível).</li>
        </ul>

        <h3>3.2. Pagamento e cobrança</h3>
        <p>
          Dados de cobrança e de assinatura (plano, valores, datas, status). Os dados do cartão são tratados diretamente pela
          Stripe; não os armazenamos.
        </p>

        <h3>3.3. Conteúdo do Contratante (como operadora)</h3>
        <ul>
          <li>Dados de pessoas físicas (nome, CPF, RG, endereço, documentos) e de pessoas jurídicas (razão social, CNPJ, representantes);</li>
          <li>Dados bancários, quando necessários para operações financeiras;</li>
          <li>Dados de processos: número, vara e comarca, partes, documentos, petições, contestações, prazos e movimentações;</li>
          <li>Contratos, propostas, tarefas, notas, registros de horas e outros documentos inseridos pelos usuários.</li>
        </ul>

        <h3>3.4. Clientes Finais (Portal do Cliente Final e aplicativos)</h3>
        <p>
          Nome e e-mail informados pelo Contratante, o código de acesso enviado por e-mail (guardado apenas de forma
          protegida), o identificador do aparelho e a plataforma usada, o endereço IP e o registro dos acessos mais
          importantes (entrada, abertura de processo e download de arquivo), e a preferência de avisos por e-mail.
        </p>

        <h3>3.5. Uso, segurança e diagnóstico</h3>
        <ul>
          <li>Endereço IP, tipo de navegador e dispositivo (user agent) e registros de autenticação e de ações relevantes;</li>
          <li>Dados técnicos de erros e, no aplicativo do advogado, a gravação de sessão descrita na Seção 7.</li>
        </ul>

        <h3>3.6. Integrações</h3>
        <ul>
          <li>
            <strong>Google Calendar</strong> (opcional): e-mail da conta Google conectada, tokens de acesso e de
            atualização (armazenados de forma cifrada) e os dados dos eventos da agenda enviados ao Google (título,
            descrição, data e horário).
          </li>
          <li>
            <strong>Consulta de processos (Escavador):</strong> números de processo, inscrição na OAB e movimentações dos
            processos consultados.
          </li>
          <li>
            <strong>Inteligência artificial:</strong> os textos e os documentos enviados em cada solicitação e os
            resultados devolvidos.
          </li>
        </ul>

        <h3>3.7. Site institucional</h3>
        <ul>
          <li>Formulários de contato e de cadastro: nome, e-mail, telefone (opcional) e mensagem;</li>
          <li>Código de afiliado e origem da campanha, quando você chega por um link de afiliado ou de anúncio;</li>
          <li>Cookies, conforme a sua escolha (Seção 8).</li>
        </ul>

        <h3>3.8. Afiliados</h3>
        <p>Dados cadastrais e de comissões das pessoas que participam do programa de afiliados.</p>
      </section>

      <section id="finalidades">
        <h2>4. Para que usamos os dados e em que base legal</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Finalidade</th>
                <th>Base legal (LGPD)</th>
              </tr>
            </thead>
            <tbody>
              {LEGAL_BASES.map((item) => (
                <tr key={item.purpose}>
                  <td>{item.purpose}</td>
                  <td>{item.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Para o Conteúdo do Contratante, a base legal é a escolhida pelo Contratante, como controlador; tratamos esses
          dados somente para prestar o serviço, conforme as instruções dele.
        </p>
      </section>

      <section id="compartilhamento">
        <h2>5. Com quem compartilhamos</h2>
        <p>
          Não vendemos nem alugamos dados pessoais. Compartilhamos dados com os terceiros abaixo, somente na medida do
          necessário para a finalidade indicada, e com autoridades quando a lei exigir.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Fornecedor</th>
                <th>Finalidade</th>
                <th>Dados</th>
              </tr>
            </thead>
            <tbody>
              {SUBPROCESSORS.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.purpose}</td>
                  <td>{item.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Também compartilhamos dados do Cliente Final com o Contratante que o convidou, e dados do Contratante com
          autoridades públicas, quando houver ordem legal. A integração com o Google Calendar segue a{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Política de Dados do Usuário dos Serviços de API do Google
          </a>
          , incluindo os requisitos de Uso Limitado.
        </p>
      </section>

      <section id="transferencias">
        <h2>6. Transferência internacional de dados</h2>
        <p>
          Alguns dos terceiros acima, em especial os de infraestrutura, inteligência artificial, e-mail, pagamentos e
          monitoramento, tratam dados fora do Brasil, principalmente nos Estados Unidos. Nesses casos, adotamos um dos
          mecanismos previstos no art. 33 da LGPD, como as cláusulas-padrão contratuais aprovadas pela ANPD (Resolução
          CD/ANPD nº 19/2024), quando aplicável. Para saber mais, escreva para o canal de privacidade.
        </p>
      </section>

      <section id="gravacao-de-sessao">
        <h2>7. Gravação de sessão e monitoramento (LogRocket e Sentry)</h2>
        <p>
          No aplicativo do advogado, usamos o <strong>LogRocket</strong> para gravar a sessão de uso (telas, cliques,
          navegação e requisições) e o <strong>Sentry</strong> para monitorar erros. Fazemos isso para dar suporte,
          encontrar e corrigir falhas, proteger a plataforma e melhorar a experiência de uso.
        </p>
        <ul>
          <li>
            <strong>O que é mascarado:</strong> todos os campos de digitação (CPF, e-mail, telefone, valores e senhas),
            os cabeçalhos de credenciais e o conteúdo das requisições de autenticação, de conta e de troca de senha.
          </li>
          <li>
            <strong>O que pode ser registrado:</strong> o texto exibido na tela e o conteúdo das demais respostas da
            plataforma, o que pode incluir dados de clientes e de processos do Contratante. Por isso o Contratante é
            informado desse tratamento nos Termos de Uso (Cláusula 13.9).
          </li>
          <li>
            <strong>Sentry:</strong> registra dados técnicos do erro, o endereço IP e o e-mail do usuário autenticado, para
            investigar falhas e tentativas de ataque.
          </li>
          <li>
            <strong>Quem acessa:</strong> apenas as pessoas que precisam dessas informações para as finalidades acima.
          </li>
          <li>
            <strong>Prazo:</strong> os dados são mantidos pelo período configurado nos provedores, limitado ao necessário
            para essas finalidades.
          </li>
          <li>
            <strong>Base legal:</strong> legítimo interesse (art. 7º, IX). Você pode se opor a esse tratamento pelo canal
            de privacidade, e analisaremos o pedido.
          </li>
          <li>O Portal do Cliente Final não usa gravação de sessão nem ferramentas de publicidade.</li>
        </ul>
      </section>

      <section id="cookies">
        <h2>8. Cookies e tecnologias similares</h2>
        <p>
          Quando você acessa o site, mostramos um aviso para você escolher quais cookies aceita.{" "}
          <strong>Enquanto você não escolher, nenhum script de estatística ou de publicidade é carregado.</strong> Você pode
          mudar a escolha quando quiser em &ldquo;Preferências de cookies&rdquo;, no rodapé do site. A escolha vale por 12
          meses.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Para quê</th>
                <th>O que usa</th>
                <th>Precisa de consentimento?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Necessários</td>
                <td>Segurança e funcionamento do site e do aplicativo, e o registro da sua escolha de cookies.</td>
                <td>
                  Armazenamento local do navegador (<code>jurione_cookie_consent</code>) no site; cookies de sessão de
                  autenticação (HttpOnly) no aplicativo.
                </td>
                <td>Não</td>
              </tr>
              <tr>
                <td>Estatística</td>
                <td>Entender como o site é usado, para melhorá-lo.</td>
                <td>Google Analytics (por exemplo, cookies <code>_ga</code> e <code>_ga_*</code>).</td>
                <td>Sim</td>
              </tr>
              <tr>
                <td>Publicidade</td>
                <td>Medir o resultado das campanhas e mostrar anúncios do JuriOne.</td>
                <td>
                  Google Ads e Google Tag Manager (por exemplo, cookies <code>_gcl_*</code> e <code>IDE</code>).
                </td>
                <td>Sim</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Se você recusar ou retirar a autorização, deixamos de carregar esses scripts e apagamos os cookies dessas
          categorias que estejam no seu navegador. Os fornecedores citados podem tratar dados conforme as próprias
          políticas de privacidade. Você também pode configurar o navegador para bloquear cookies, o que pode afetar o
          funcionamento do site.
        </p>
      </section>

      <section id="seguranca">
        <h2>9. Segurança</h2>
        <p>Adotamos medidas técnicas e administrativas para proteger os dados, entre elas:</p>
        <ul>
          <li>criptografia em trânsito (HTTPS/TLS);</li>
          <li>criptografia de credenciais sensíveis, como chaves de API e tokens de integrações (AES-256);</li>
          <li>autenticação com tokens em cookies HttpOnly, e armazenamento protegido de códigos e tokens de acesso;</li>
          <li>controle de acesso por níveis de permissão e isolamento lógico entre Contratantes;</li>
          <li>registros e trilhas de auditoria de acessos e de alterações relevantes;</li>
          <li>limites de tentativas de acesso e monitoramento de erros e de segurança;</li>
          <li>testes de segurança da aplicação.</li>
        </ul>
        <p>Nenhuma medida elimina totalmente o risco; por isso mantemos também procedimentos de resposta a incidentes (Seção 13).</p>
      </section>

      <section id="retencao">
        <h2>10. Por quanto tempo guardamos os dados</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Dados</th>
                <th>Prazo</th>
              </tr>
            </thead>
            <tbody>
              {RETENTION.map((item) => (
                <tr key={item.data}>
                  <td>{item.data}</td>
                  <td>{item.period}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Quando o prazo termina, os dados são eliminados de forma segura ou anonimizados, exceto se a lei exigir a guarda.
        </p>
      </section>

      <section id="direitos">
        <h2>11. Seus direitos</h2>
        <p>Nos termos do art. 18 da LGPD, você pode pedir, a qualquer momento e sem custo:</p>
        <ul>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;</li>
          <li>portabilidade dos dados a outro fornecedor;</li>
          <li>eliminação dos dados tratados com base no seu consentimento;</li>
          <li>informação sobre as entidades com as quais compartilhamos os dados;</li>
          <li>informação sobre a possibilidade de não fornecer consentimento e sobre as consequências da recusa;</li>
          <li>revogação do consentimento, sem prejuízo do tratamento já realizado;</li>
          <li>oposição a tratamento feito com base em legítimo interesse, e revisão de decisões tomadas unicamente de forma automatizada.</li>
        </ul>
        <p>
          <strong>Como pedir:</strong> envie um e-mail para <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>, indicando
          o direito que deseja exercer. Podemos pedir informações para confirmar a sua identidade. Respondemos
          imediatamente à confirmação e ao acesso em formato simplificado e, se você pedir a declaração completa, em até 15
          (quinze) dias. Se o dado estiver sob o controle de um escritório, encaminhamos o pedido a ele (Seção 2). Você
          também pode reclamar à{" "}
          <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
            Autoridade Nacional de Proteção de Dados (ANPD)
          </a>
          .
        </p>
      </section>

      <section id="sensiveis-e-menores">
        <h2>12. Dados sensíveis, crianças e adolescentes</h2>
        <p>
          O {COMPANY.product} é destinado a profissionais do direito e empresas, e não coleta dados de menores de 18 anos
          para o próprio cadastro. No entanto, os processos e documentos que os Contratantes inserem podem conter dados
          pessoais sensíveis (como saúde, origem racial ou étnica, convicção religiosa ou política) e dados de crianças e
          adolescentes, por exemplo em causas de família. Esses dados são tratados somente como operadora, por instrução do
          Contratante, que é o controlador e responde pela base legal desse tratamento. Se tomarmos conhecimento de coleta
          indevida de dados de menores no cadastro, eliminaremos essas informações.
        </p>
      </section>

      <section id="incidentes">
        <h2>13. Incidentes de segurança</h2>
        <p>
          Se ocorrer um incidente que possa acarretar risco ou dano relevante aos titulares, tomaremos as medidas para
          contê-lo e corrigi-lo e o documentaremos. Quando formos a controladora dos dados, comunicaremos a ANPD e os
          titulares afetados no prazo do regulamento da ANPD (Resolução CD/ANPD nº 15/2024: 3 dias úteis a partir da ciência
          de que o incidente afetou dados pessoais). Quando formos operadora, avisaremos o Contratante, que é o controlador,
          conforme os Termos de Uso (Cláusula 13.8).
        </p>
      </section>

      <section id="inteligencia-artificial">
        <h2>14. Inteligência artificial e decisões automatizadas</h2>
        <p>
          A inteligência artificial da plataforma gera sugestões e rascunhos que o usuário deve revisar. Não tomamos
          decisões que afetem seus direitos com base unicamente em tratamento automatizado. Você pode pedir a revisão de
          qualquer decisão automatizada que o afete (LGPD, art. 20) pelo canal de privacidade. Não usamos o conteúdo dos
          Contratantes para treinar modelos próprios.
        </p>
      </section>

      <section id="alteracoes">
        <h2>15. Alterações desta Política</h2>
        <p>
          Podemos atualizar esta Política. Alterações relevantes serão comunicadas por e-mail ou pela plataforma. A data da
          última atualização está no início deste documento. Esta Política deve ser lida junto com os{" "}
          <a href="/termos-uso">Termos de Uso</a> e com a página <a href="/lgpd">Conformidade com a LGPD</a>.
        </p>
      </section>

      <section id="contato">
        <h2>16. Contato</h2>
        <ul>
          <li>
            <strong>E-mail:</strong> <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>
          </li>
          <li>
            <strong>Controladora:</strong> {COMPANY.brand}, CNPJ {COMPANY.cnpj}, {COMPANY.serviceAddress}.
          </li>
        </ul>
      </section>
    </LegalLayout>
  );
};

export default PrivacyPolicy;
