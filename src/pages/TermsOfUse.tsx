import { LegalLayout } from "@/components/landing/LegalLayout";
import { LEGAL_UPDATED } from "@/config/legal";
import { COMPANY, SITE_CONTACT } from "@/config/site";

const TermsOfUse = () => {
  const legalEmail = SITE_CONTACT.legalEmail;
  const privacyEmail = SITE_CONTACT.privacyEmail;

  return (
    <LegalLayout title="Termos de Uso" lastUpdated={LEGAL_UPDATED}>
      <section id="secao-1">
        <h2>1. Quem somos e aceitação destes Termos</h2>
        <p>
          <strong>1.1.</strong> O {COMPANY.product} é uma plataforma de gestão e automação jurídica oferecida como serviço
          (software como serviço), desenvolvida, mantida e operada pela <strong>{COMPANY.brand}</strong> (nome
          empresarial: {COMPANY.legalName}, {COMPANY.legalForm}, nome fantasia {COMPANY.tradeName}), inscrita no CNPJ
          sob o nº <strong>{COMPANY.cnpj}</strong>, com sede cadastral em {COMPANY.seat} e endereço de atendimento em{" "}
          {COMPANY.serviceAddress} (&ldquo;{COMPANY.brand}&rdquo;, &ldquo;nós&rdquo;).
        </p>
        <p>
          <strong>1.2.</strong> Ao criar uma conta, marcar o aceite ou utilizar a plataforma, você declara que leu e
          concorda com estes Termos de Uso e com a{" "}
          <a href="/politica-privacidade">Política de Privacidade</a>. Registramos a versão aceita, a data, a hora e o
          endereço IP do aceite, como prova da contratação.
        </p>
        <p>
          <strong>1.3.</strong> Se você aceita em nome de um escritório ou de uma empresa, declara ter poderes para
          vinculá-lo a estes Termos.
        </p>
        <p>
          <strong>1.4.</strong> Estes Termos, a Política de Privacidade e a página{" "}
          <a href="/lgpd">Conformidade com a LGPD</a> formam o contrato completo entre as partes. Se você não concordar
          com qualquer parte deles, não utilize a plataforma.
        </p>
      </section>

      <section id="secao-2">
        <h2>2. Definições</h2>
        <ul>
          <li>
            <strong>Plataforma:</strong> o sistema {COMPANY.product}, incluindo aplicação web, aplicativos móveis, Portal do
            Cliente Final, APIs e o site institucional.
          </li>
          <li>
            <strong>Contratante:</strong> o profissional do direito, escritório ou empresa que contrata a plataforma
            (também chamado, nos sistemas, de &ldquo;tenant&rdquo;).
          </li>
          <li>
            <strong>Usuário:</strong> a pessoa física que acessa a plataforma com credenciais próprias, em nome do
            Contratante.
          </li>
          <li>
            <strong>Cliente do Contratante:</strong> a pessoa, física ou jurídica, atendida pelo Contratante e cadastrada
            na plataforma.
          </li>
          <li>
            <strong>Cliente Final:</strong> o Cliente do Contratante que recebe acesso ao Portal do Cliente Final ou ao
            aplicativo para acompanhar, somente para leitura, o que o Contratante decidir compartilhar.
          </li>
          <li>
            <strong>Conteúdo do Contratante:</strong> todos os dados, documentos, peças, contratos, informações de
            processos e de clientes que o Contratante e seus Usuários inserem, geram ou importam na plataforma.
          </li>
          <li>
            <strong>LGPD:</strong> Lei nº 13.709/2018. Os termos <em>dado pessoal, titular, controlador, operador,
            encarregado e tratamento</em> têm o significado que a LGPD lhes dá. <strong>Suboperador</strong> é o terceiro
            contratado por nós, como operadores, para tratar dados pessoais do Conteúdo do Contratante.
          </li>
        </ul>
      </section>

      <section id="secao-3">
        <h2>3. Elegibilidade e conta</h2>
        <p>Para utilizar a plataforma, você deve:</p>
        <ul>
          <li>ser maior de 18 anos e ter capacidade legal para contratar;</li>
          <li>ser profissional do direito ou representante legal de escritório ou empresa;</li>
          <li>fornecer informações verdadeiras, completas e atualizadas no cadastro.</li>
        </ul>
        <p>Você também concorda em:</p>
        <ul>
          <li>manter suas credenciais em sigilo; elas são pessoais e intransferíveis, e não devem ser compartilhadas;</li>
          <li>nos avisar imediatamente sobre qualquer uso não autorizado da sua conta;</li>
          <li>responder por todas as atividades realizadas com suas credenciais.</li>
        </ul>
        <p>
          Cada endereço de e-mail pode estar vinculado a uma única conta ativa na plataforma.
        </p>
      </section>

      <section id="secao-4">
        <h2>4. Período de teste</h2>
        <p>
          Oferecemos um período de teste gratuito de 14 dias, com acesso às funcionalidades do plano de teste, sujeito aos
          limites próprios dele (por exemplo, número de usuários e franquia de uso de inteligência artificial), indicados
          na página de planos e na plataforma. Ao final do período, o acesso é bloqueado até a contratação de um plano
          pago. Os
          dados de contas de teste não convertidas poderão ser eliminados após o encerramento do período, observadas as
          regras de retenção da Política de Privacidade.
        </p>
      </section>

      <section id="secao-5">
        <h2>5. Planos, usuários e limites de uso</h2>
        <p>
          <strong>5.1. Planos.</strong> Oferecemos quatro planos, com as características abaixo. Preços, volumes de
          armazenamento, franquias de uso e demais detalhes constam na página de planos e na plataforma; em caso de
          divergência, vale o plano contratado.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Plano</th>
                <th>Usuários</th>
                <th>Recursos principais</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Básico</td>
                <td>1</td>
                <td>Gestão de processos, clientes e contratos, com recursos de IA em franquia mensal reduzida.</td>
              </tr>
              <tr>
                <td>Intermediário</td>
                <td>até 5</td>
                <td>Recursos de IA com franquia mensal e gestão de usuários.</td>
              </tr>
              <tr>
                <td>Profissional</td>
                <td>até 10</td>
                <td>Recursos de IA com franquia mensal ampliada, relatórios e suporte prioritário.</td>
              </tr>
              <tr>
                <td>Empresarial</td>
                <td>até 15</td>
                <td>
                  Recursos de IA sem franquia mensal fixa (sujeitos ao uso razoável da Cláusula 5.2), relatórios, acesso à
                  API (com limite de requisições), backup automático e suporte prioritário e dedicado.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>5.2. Franquias e uso razoável.</strong> O uso de inteligência artificial e das integrações de consulta de
          processos (Cláusula 11) é limitado por franquias mensais, que variam conforme o plano. Esgotada a franquia, as
          funcionalidades correspondentes ficam indisponíveis até a renovação do período ou a mudança de plano. Nos
          recursos oferecidos sem limite numérico (como a IA do plano Empresarial), o uso deve ser razoável e compatível
          com a atividade profissional do Contratante, e continua sujeito aos limites técnicos de proteção da plataforma,
          como o número de requisições por período. Em caso de uso abusivo ou que comprometa a estabilidade do serviço,
          poderemos limitar o recurso, mediante aviso ao Contratante.
        </p>
        <p>
          <strong>5.3. Limite de usuários.</strong> Se o número de usuários ativos exceder o limite do plano (por exemplo,
          após uma redução de plano), o Contratante terá <strong>7 (sete) dias</strong> para regularizar a situação,
          escolhendo quais usuários permanecem ativos ou mudando de plano. Esgotado o prazo, os usuários excedentes poderão
          ser suspensos, sem exclusão dos seus dados.
        </p>
        <p>
          <strong>5.4. Alterações.</strong> Podemos criar, alterar ou descontinuar planos e recursos. Alterações que
          reduzam recursos ou aumentem preços de um plano contratado só valem para o Contratante após aviso com, no mínimo,
          30 (trinta) dias de antecedência, podendo ele cancelar antes da mudança, sem penalidade.
        </p>
      </section>

      <section id="secao-6">
        <h2>6. Pagamento, renovação, inadimplência e cancelamento</h2>
        <p>
          <strong>6.1. Pagamento e renovação.</strong> Os pagamentos são processados pela Stripe. As assinaturas são
          mensais e renovadas automaticamente, com cobrança no início de cada período, até o cancelamento. Os preços
          informados podem estar sujeitos a tributos, quando aplicáveis.
        </p>
        <p>
          <strong>6.2. Inadimplência.</strong> Se a cobrança falhar, tentaremos novamente e avisaremos o Contratante por
          e-mail. Persistindo a falta de pagamento, o acesso poderá ser suspenso após o prazo de tolerância informado na
          plataforma e por e-mail, e será restabelecido com a regularização. Durante a suspensão, os dados são preservados,
          mas ficam inacessíveis.
        </p>
        <p>
          <strong>6.3. Cancelamento.</strong> O Contratante pode cancelar a assinatura a qualquer momento pela plataforma. O
          acesso continua até o final do período já pago, e não há reembolso proporcional do período em curso, ressalvados:
          (a) o direito de arrependimento de 7 (sete) dias, com devolução integral, quando a legislação de defesa do
          consumidor se aplicar à contratação (art. 49 do Código de Defesa do Consumidor); e (b) os casos de falha na
          prestação do serviço que nos seja atribuível.
        </p>
      </section>

      <section id="secao-7">
        <h2>7. Licença de uso e propriedade intelectual</h2>
        <p>
          <strong>7.1.</strong> Concedemos ao Contratante uma licença limitada, não exclusiva, intransferível e revogável
          para usar a plataforma durante a vigência do contrato, para suas atividades profissionais. A plataforma, incluindo
          código, design, marcas, logotipos e funcionalidades, é protegida pela legislação de propriedade intelectual e
          pertence à {COMPANY.brand}; nenhum direito sobre ela é transferido, além da licença acima.
        </p>
        <p>
          <strong>7.2.</strong> O Contratante mantém todos os direitos sobre o Conteúdo do Contratante. Ao utilizar a
          plataforma, ele nos concede licença limitada para armazenar, processar, exibir e transmitir esse conteúdo
          exclusivamente para prestar o serviço (incluindo suporte, segurança e manutenção).
        </p>
        <p>
          <strong>7.3.</strong> Sugestões e comentários que você nos enviar sobre a plataforma podem ser usados por nós
          sem obrigação de pagamento ou de atribuição.
        </p>
      </section>

      <section id="secao-8">
        <h2>8. Uso aceitável</h2>
        <p>Ao utilizar a plataforma, você concorda em não:</p>
        <ul>
          <li>usá-la para fins ilegais, fraudulentos ou diferentes da atividade profissional para a qual foi contratada;</li>
          <li>tentar acessar áreas restritas, contas ou dados de outros Contratantes ou usuários;</li>
          <li>interferir no funcionamento da plataforma ou contornar limites, franquias ou controles de segurança;</li>
          <li>realizar engenharia reversa, descompilação ou desmontagem do software;</li>
          <li>introduzir vírus, malware ou código malicioso;</li>
          <li>usar sistemas automatizados (robôs, raspagem de dados) para acessá-la sem autorização por escrito;</li>
          <li>revender, sublicenciar ou disponibilizar o acesso a terceiros que não sejam Usuários do Contratante;</li>
          <li>inserir conteúdo que viole direitos de terceiros ou a lei;</li>
          <li>compartilhar suas credenciais de acesso.</li>
        </ul>
      </section>

      <section id="secao-9">
        <h2>9. Responsabilidades do Contratante e dos usuários</h2>
        <p>O Contratante é responsável por:</p>
        <ul>
          <li>
            <strong>Veracidade e legalidade dos dados:</strong> garantir que o Conteúdo do Contratante seja verdadeiro, que
            tenha base legal para tratá-lo e para inseri-lo na plataforma, e que seu uso esteja em conformidade com a
            legislação aplicável;
          </li>
          <li>
            <strong>Sigilo profissional:</strong> observar o sigilo e os demais deveres éticos da advocacia (Estatuto da
            Advocacia e da OAB e Código de Ética e Disciplina) no uso da plataforma e no compartilhamento de informações
            com terceiros;
          </li>
          <li>
            <strong>Transparência com seus clientes:</strong> informar seus clientes e seus usuários sobre o tratamento de
            dados pessoais que realiza com a plataforma, inclusive sobre o compartilhamento com Clientes Finais (Cláusula
            12) e sobre as ferramentas de monitoramento descritas na Cláusula 13.9;
          </li>
          <li>
            <strong>Usuários e permissões:</strong> conceder acesso apenas a quem precisa, definir os níveis de permissão
            adequados e remover prontamente o acesso de quem deixar o escritório;
          </li>
          <li>
            <strong>Prazos e atos processuais:</strong> a plataforma é ferramenta de apoio. O controle dos prazos
            processuais e o cumprimento das obrigações profissionais são do advogado, que deve manter controles próprios e
            alternativos;
          </li>
          <li>
            <strong>Cópias dos dados:</strong> manter cópias dos dados importantes, podendo exportá-los pela plataforma. O
            backup automático é um recurso de determinados planos (atualmente, o Empresarial);
          </li>
          <li>
            <strong>Revisão de conteúdo gerado por IA:</strong> revisar e validar todo conteúdo gerado por inteligência
            artificial antes de utilizá-lo (Cláusula 10).
          </li>
        </ul>
      </section>

      <section id="secao-10">
        <h2>10. Inteligência artificial</h2>
        <p>
          <strong>10.1. Funcionalidades.</strong> A plataforma usa inteligência artificial para gerar petições, contestações
          e outros documentos, analisar contratos e identificar cláusulas de risco, extrair informações de processos e
          documentos e responder a perguntas por meio de um assistente jurídico.
        </p>
        <p>
          <strong>10.2. Natureza do resultado.</strong> O conteúdo gerado é uma sugestão de apoio, e pode conter erros,
          omissões ou informações desatualizadas. Ele não substitui o trabalho do profissional nem constitui aconselhamento
          jurídico. Todo conteúdo deve ser revisado e validado por profissional qualificado, que é o único responsável pelo
          uso que fizer dele em processos judiciais, em documentos legais e perante seus clientes. O Contratante deve
          observar as normas e as orientações da OAB sobre o uso de inteligência artificial.
        </p>
        <p>
          <strong>10.3. Provedores.</strong> As funcionalidades de IA dependem de provedores externos (atualmente OpenAI,
          Anthropic e Google), que atuam como suboperadores. O texto e os documentos enviados em cada solicitação são
          transmitidos ao provedor para gerar o resultado. Não utilizamos o Conteúdo do Contratante para treinar modelos
          próprios; o tratamento feito por cada provedor segue o contrato e as políticas dele.
        </p>
        <p>
          <strong>10.4. Chave própria de IA.</strong> O Contratante pode configurar credenciais de API de um provedor de
          sua escolha. Nesse caso, ele responde pelos custos, pelos termos de uso do provedor e pela regularidade do uso, e
          as solicitações passam a ser feitas com a conta dele. Armazenamos as credenciais de forma cifrada e ele pode
          removê-las a qualquer momento.
        </p>
      </section>

      <section id="secao-11">
        <h2>11. Integrações com terceiros</h2>
        <p>
          A plataforma oferece integrações com serviços de terceiros, cuja disponibilidade, funcionalidades e regras não
          controlamos. O uso de cada integração está sujeito, cumulativamente, a estes Termos e aos termos do terceiro.
        </p>
        <p>
          <strong>11.1. Google Calendar</strong> (opcional). Só é ativada mediante conexão e autorização explícita do
          usuário, por meio do consentimento OAuth do Google. O usuário pode desconectá-la a qualquer momento na
          plataforma, o que revoga o acesso concedido e exclui as credenciais armazenadas. Não nos responsabilizamos por
          eventos ou dados que deixem de sincronizar por falhas do provedor.
        </p>
        <p>
          <strong>11.2. Consulta e monitoramento de processos (Escavador).</strong> A importação e o monitoramento de
          processos por número (CNJ) ou por inscrição na OAB usam o serviço da Escavador. As informações vêm de fontes
          públicas e do provedor, e não garantimos que estejam completas, exatas ou atualizadas em tempo real. O uso tem
          cotas mensais por plano. O Contratante deve usar essas informações apenas para finalidades profissionais lícitas e
          de acordo com a legislação, inclusive a LGPD.
        </p>
        <p>
          <strong>11.3. Outras integrações.</strong> Incluem, entre outras, o processador de pagamentos (Stripe), o envio de
          e-mails e consultas públicas de endereço e de CNPJ. Podem ser alteradas ou descontinuadas conforme as condições
          dos provedores.
        </p>
      </section>

      <section id="secao-12">
        <h2>12. Portal do Cliente Final e aplicativos</h2>
        <p>
          <strong>12.1.</strong> O Portal do Cliente Final e os aplicativos móveis permitem que o Contratante compartilhe
          com seus clientes, somente para leitura, informações de processos, prazos, documentos e contratos.
        </p>
        <p>
          <strong>12.2.</strong> É o Contratante quem decide o que compartilhar, com quem e quando. Ele responde pelo
          conteúdo compartilhado, pela base legal desse compartilhamento e por informar seus clientes. O acesso do Cliente
          Final é feito por convite do Contratante e por código enviado ao e-mail dele, e o Cliente Final pode encerrar o
          próprio acesso a qualquer momento.
        </p>
        <p>
          <strong>12.3.</strong> A relação jurídica sobre o objeto dos processos é exclusivamente entre o Contratante e
          seus clientes. A {COMPANY.brand} não é parte dessa relação, não presta serviços jurídicos e não responde pelas
          informações que o Contratante decide compartilhar.
        </p>
        <p>
          <strong>12.4.</strong> Os aplicativos podem ser distribuídos por lojas de terceiros (Apple e Google), sujeitos
          às regras delas, e podem exigir atualização para uma versão mínima para continuar funcionando. Os termos
          exibidos ao Cliente Final no portal e nos aplicativos complementam estes Termos nessa relação.
        </p>
      </section>

      <section id="secao-13">
        <h2>13. Proteção de dados pessoais (adendo de tratamento de dados)</h2>
        <p>
          <strong>13.1. Papéis.</strong> Em relação aos dados pessoais contidos no Conteúdo do Contratante (clientes,
          partes, processos, documentos), o <strong>Contratante é o controlador</strong> e a {COMPANY.brand} é a{" "}
          <strong>operadora</strong> (LGPD, art. 5º, VI e VII). Em relação aos dados de cadastro, de cobrança, de segurança
          e de uso da plataforma e do site, e à comunicação comercial, a {COMPANY.brand} é a controladora, nos termos da
          Política de Privacidade.
        </p>
        <p>
          <strong>13.2. Instruções.</strong> Tratamos os dados do Conteúdo do Contratante somente para prestar o serviço
          contratado, conforme estes Termos e as instruções do Contratante expressas no uso das funcionalidades e das
          configurações da plataforma. Se entendermos que uma instrução viola a lei, avisaremos o Contratante.
        </p>
        <p>
          <strong>13.3. Obrigações do Contratante.</strong> Como controlador, o Contratante é responsável por ter base legal
          para o tratamento, por informar os titulares, por inserir apenas os dados necessários e por atender às
          solicitações dos titulares sobre os dados que controla.
        </p>
        <p>
          <strong>13.4. Confidencialidade.</strong> As pessoas autorizadas a tratar dados pessoais em nosso nome estão
          sujeitas a dever de confidencialidade.
        </p>
        <p>
          <strong>13.5. Segurança.</strong> Adotamos medidas técnicas e administrativas aptas a proteger os dados contra
          acessos não autorizados e situações acidentais ou ilícitas (LGPD, art. 46), descritas na Política de
          Privacidade.
        </p>
        <p>
          <strong>13.6. Suboperadores.</strong> O Contratante autoriza, de forma geral, a contratação de suboperadores. A
          lista atual está na Política de Privacidade. Antes de incluir ou substituir um suboperador que trate dados do
          Conteúdo do Contratante, avisaremos por e-mail ou pela plataforma, com antecedência razoável (em regra, 15
          dias), e o Contratante poderá apresentar objeção fundamentada. Os suboperadores são contratados com obrigações de
          proteção compatíveis com as deste adendo.
        </p>
        <p>
          <strong>13.7. Direitos dos titulares.</strong> Se recebermos uma solicitação de titular sobre dados do Conteúdo
          do Contratante, a encaminharemos ao Contratante, sem respondê-la no mérito, salvo determinação legal. Auxiliamos o
          Contratante a atendê-las com os recursos da plataforma (por exemplo, exportação, correção e exclusão de dados).
        </p>
        <p>
          <strong>13.8. Incidentes de segurança.</strong> Se confirmarmos um incidente de segurança que afete dados do
          Conteúdo do Contratante, avisaremos o Contratante sem demora injustificada, buscando fazê-lo em até 48
          (quarenta e oito) horas da confirmação, e informaremos o que soubermos para que ele possa cumprir as obrigações
          do controlador (LGPD, art. 48, e regulamento da ANPD sobre comunicação de incidentes).
        </p>
        <p>
          <strong>13.9. Monitoramento e gravação de sessão.</strong> Para suporte, segurança e qualidade, usamos
          ferramentas de diagnóstico, inclusive gravação de sessão (LogRocket) e monitoramento de erros (Sentry). As
          gravações mascaram os campos de digitação, as credenciais e o conteúdo das requisições de autenticação e de
          conta, mas <strong>o texto exibido na tela pode ser registrado</strong>, o que pode incluir dados de clientes do
          Contratante. O acesso às gravações é restrito às pessoas que precisam dele para essas finalidades. O Contratante
          reconhece esse tratamento e deve informar seus usuários e clientes quando necessário. Objeções podem ser enviadas
          ao canal de privacidade ({privacyEmail}) e serão analisadas, com a adoção de medidas adicionais quando viável.
        </p>
        <p>
          <strong>13.10. Transferência internacional.</strong> Alguns suboperadores tratam dados fora do Brasil. Nesses
          casos, usamos um dos mecanismos previstos no art. 33 da LGPD, como as cláusulas-padrão contratuais aprovadas pela
          ANPD, quando aplicável.
        </p>
        <p>
          <strong>13.11. Demonstração de conformidade.</strong> Mediante solicitação razoável, forneceremos as informações
          necessárias para demonstrar o cumprimento deste adendo, em regra uma vez por ano, salvo em caso de incidente ou
          de exigência da ANPD.
        </p>
        <p>
          <strong>13.12. Término.</strong> Encerrado o contrato ou solicitada a exclusão da conta, o Contratante tem 30
          (trinta) dias para exportar os dados. Depois disso, eliminamos ou anonimizamos o Conteúdo do Contratante, salvo
          quando a lei exigir a sua guarda.
        </p>
        <p>
          <strong>13.13. Responsabilidade.</strong> Cada parte responde pelos danos que causar ao descumprir a LGPD e este
          adendo, nos termos dos arts. 42 a 45 da lei.
        </p>
      </section>

      <section id="secao-14">
        <h2>14. Confidencialidade e sigilo profissional</h2>
        <p>
          O Conteúdo do Contratante é confidencial. Nossa equipe só o acessa quando necessário para prestar suporte
          solicitado pelo Contratante, manter a segurança e a estabilidade da plataforma ou cumprir obrigação legal, de
          forma restrita e registrada. Se uma autoridade competente exigir o acesso a conteúdo do Contratante,
          cumpriremos a ordem na medida exigida e, quando a lei permitir, avisaremos o Contratante. O sigilo profissional
          e a defesa dos interesses dos clientes do Contratante são deveres dele, e não são transferidos à{" "}
          {COMPANY.brand}.
        </p>
      </section>

      <section id="secao-15">
        <h2>15. Disponibilidade, manutenção e dependência de terceiros</h2>
        <p>
          <strong>15.1. Nível de esforço.</strong> Empregamos esforços comercialmente razoáveis para manter a plataforma
          disponível. <strong>Não garantimos um percentual mínimo de disponibilidade</strong> e não assumimos obrigação de
          resultado quanto ao tempo de atividade.
        </p>
        <p>
          <strong>15.2. Manutenção.</strong> Podem ocorrer janelas de manutenção programada, preferencialmente fora do
          horário comercial, com aviso prévio pelos canais da plataforma sempre que viável.
        </p>
        <p>
          <strong>15.3. Dependência de terceiros.</strong> A plataforma depende de sistemas e serviços de terceiros que não
          controlamos, como provedores de hospedagem e nuvem, de inteligência artificial, de pagamentos, de e-mail e de
          armazenamento, APIs públicas, integrações de calendário e os sistemas dos tribunais e órgãos judiciais
          consultados. Não nos responsabilizamos por falhas, lentidão, alterações ou indisponibilidade da plataforma
          decorrentes, direta ou indiretamente, desses terceiros, de ataques cibernéticos a eles, de falhas de conectividade,
          de caso fortuito ou de força maior.
        </p>
        <p>
          <strong>15.4. Comunicação.</strong> Em caso de indisponibilidade relevante, buscaremos informar os usuários por
          e-mail ou pela plataforma, na medida do razoável. A indisponibilidade temporária, por si só, não gera direito a
          reembolso, crédito ou indenização, sem prejuízo do disposto na Cláusula 16 e nos direitos legais irrenunciáveis.
        </p>
      </section>

      <section id="secao-16">
        <h2>16. Limitação de responsabilidade</h2>
        <p>Na máxima extensão permitida pela legislação brasileira:</p>
        <ul>
          <li>
            a plataforma é fornecida &ldquo;como está&rdquo; e &ldquo;conforme disponível&rdquo;, sem garantia de
            funcionamento ininterrupto ou livre de erros, nem de que atenderá a todas as necessidades específicas do
            Contratante;
          </li>
          <li>não nos responsabilizamos por decisões profissionais tomadas com base em informações ou documentos da plataforma;</li>
          <li>
            não nos responsabilizamos por danos indiretos, lucros cessantes, perda de chance, perda de clientela ou
            prazos processuais perdidos em razão de indisponibilidade da plataforma, cabendo ao Contratante manter
            controles próprios e alternativos de prazos (Cláusula 9);
          </li>
          <li>
            não nos responsabilizamos por perda de dados decorrente de uso inadequado ou de falta de cópias pelo
            Contratante;
          </li>
          <li>
            nossa responsabilidade total e agregada fica limitada ao valor efetivamente pago pelo Contratante à{" "}
            {COMPANY.brand} nos 12 (doze) meses anteriores ao evento que originou a reclamação.
          </li>
        </ul>
        <p>
          Estas limitações não se aplicam em caso de dolo ou culpa grave, nem nas hipóteses em que a lei não permita limitar
          a responsabilidade, inclusive perante o consumidor.
        </p>
      </section>

      <section id="secao-17">
        <h2>17. Suspensão e encerramento</h2>
        <p>
          <strong>17.1.</strong> O Contratante pode encerrar o contrato a qualquer momento (Cláusula 6.3).
        </p>
        <p>
          <strong>17.2.</strong> Podemos suspender ou encerrar a conta se houver violação destes Termos, uso ilegal ou
          fraudulento, ou compartilhamento não autorizado de acesso. Quando a violação puder ser corrigida, avisaremos o
          Contratante e daremos 5 (cinco) dias para corrigi-la. A suspensão pode ser imediata, sem aviso prévio, em caso de
          fraude, de risco à segurança da plataforma ou de terceiros, ou de ordem de autoridade competente. A suspensão por
          inadimplência segue a Cláusula 6.2.
        </p>
        <p>
          <strong>17.3.</strong> Encerrado o contrato, o acesso é desativado, e o Contratante tem 30 dias para exportar seus
          dados (Cláusula 13.12). Permanecem em vigor as cláusulas que, por sua natureza, devam subsistir, como as de
          propriedade intelectual, proteção de dados, confidencialidade, limitação de responsabilidade e foro.
        </p>
      </section>

      <section id="secao-18">
        <h2>18. Alterações destes Termos</h2>
        <p>
          Podemos atualizar estes Termos. Alterações relevantes serão comunicadas por e-mail ou pela plataforma com, no
          mínimo, 30 (trinta) dias de antecedência, salvo quando a mudança for exigida por lei ou por motivo de segurança,
          caso em que valerá desde logo. O uso continuado após a data de vigência indica aceitação; quem não concordar pode
          cancelar antes dela, sem penalidade. A data da última atualização consta no início deste documento, e a versão
          aceita por você fica registrada. Versões anteriores podem ser solicitadas pelo canal abaixo.
        </p>
      </section>

      <section id="secao-19">
        <h2>19. Comunicações</h2>
        <p>
          As comunicações serão feitas por meio eletrônico, para o e-mail cadastrado e por avisos na plataforma. O
          Contratante deve manter seus dados de contato atualizados e considera-se recebida a comunicação enviada a esse
          endereço.
        </p>
      </section>

      <section id="secao-20">
        <h2>20. Disposições gerais</h2>
        <ul>
          <li>
            <strong>Cessão.</strong> O Contratante não pode ceder estes Termos sem a nossa concordância por escrito. Podemos
            cedê-los em caso de reorganização societária ou venda do negócio, com aviso ao Contratante.
          </li>
          <li>
            <strong>Integralidade.</strong> Estes Termos e os documentos a que remetem substituem entendimentos anteriores
            sobre o mesmo assunto.
          </li>
          <li>
            <strong>Tolerância e divisibilidade.</strong> A tolerância de uma parte não importa renúncia a direito. Se uma
            cláusula for considerada inválida, as demais continuam em vigor.
          </li>
          <li>
            <strong>Independência.</strong> Estes Termos não criam sociedade, representação ou vínculo de emprego entre as
            partes.
          </li>
        </ul>
      </section>

      <section id="secao-21">
        <h2>21. Lei aplicável e foro</h2>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de{" "}
          {COMPANY.venue}, sede cadastral da {COMPANY.brand}, para dirimir controvérsias, ressalvado o direito do
          consumidor de propor a ação no foro do seu domicílio, quando a legislação de defesa do consumidor se aplicar.
        </p>
      </section>

      <section id="secao-22">
        <h2>22. Contato</h2>
        <p>Para dúvidas sobre estes Termos de Uso:</p>
        <ul>
          <li>
            <strong>E-mail:</strong> <a href={`mailto:${legalEmail}`}>{legalEmail}</a>
          </li>
          <li>
            <strong>Formulário de contato:</strong> <a href="/#contato">jurione.com.br/#contato</a>
          </li>
          <li>
            <strong>Fornecedora:</strong> {COMPANY.brand}, CNPJ {COMPANY.cnpj}, {COMPANY.serviceAddress}.
          </li>
        </ul>
      </section>
    </LegalLayout>
  );
};

export default TermsOfUse;
