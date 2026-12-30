import { Link } from 'react-router-dom'
import { reabrirPreferencias } from '../analytics.js'

const EMAIL = 'contato@flvbadvocacia.com.br'

export default function Privacidade() {
  return (
    <article className="post">
      <p className="eyebrow">Institucional</p>
      <time dateTime="2026-12-29">Atualizada em 29 de dezembro de 2026</time>
      <h1>Política de Privacidade e Cookies</h1>
      <div className="post__corpo">
        <p>
          Esta política explica como o escritório Fernandes, Lopes e Villas Bôas Advocacia trata os
          dados pessoais de quem visita este site, em conformidade com a Lei Geral de Proteção de
          Dados (Lei nº 13.709/2018 — LGPD).
        </p>

        <h2>Quais dados coletamos</h2>
        <p>
          <strong>Dados de navegação (somente com seu consentimento):</strong> se você aceitar os
          cookies de análise, utilizamos o Google Analytics para coletar informações como páginas
          visitadas, tempo de permanência, tipo de dispositivo e navegador, cidade aproximada e a
          origem do acesso (por exemplo, busca no Google ou redes sociais). Esses dados são
          estatísticos e não são usados para identificá-lo pessoalmente.
        </p>
        <p>
          <strong>Dados que você nos envia:</strong> ao entrar em contato por WhatsApp ou e-mail,
          recebemos as informações que você decidir compartilhar, como nome, telefone e o relato
          do seu caso. Esse contato acontece diretamente nesses serviços, e não por meio deste
          site.
        </p>

        <h2>Para que usamos</h2>
        <p>
          Os dados de navegação servem para entender quais conteúdos são mais úteis e melhorar o
          site. Os dados enviados por WhatsApp ou e-mail são usados exclusivamente para responder
          ao seu contato e, se for o caso, prestar o atendimento jurídico solicitado, sob o dever
          de sigilo profissional da advocacia.
        </p>

        <h2>Cookies</h2>
        <p>
          Cookies são pequenos arquivos guardados no seu navegador. Este site usa apenas cookies
          de análise do Google Analytics, que só são ativados se você clicar em "Aceitar" no aviso
          exibido na primeira visita. Se você recusar, o site funciona normalmente, sem nenhum
          cookie de análise. Guardamos sua escolha no próprio navegador para não perguntar
          novamente.
        </p>
        <p>
          <button type="button" className="link-botao" onClick={reabrirPreferencias}>
            Alterar minhas preferências de cookies
          </button>
        </p>

        <h2>Compartilhamento</h2>
        <p>
          Os dados de navegação são processados pelo Google, que pode armazená-los em servidores
          fora do Brasil, conforme a política de privacidade do próprio Google. Não vendemos nem
          compartilhamos seus dados com terceiros para fins de publicidade.
        </p>

        <h2>Seus direitos</h2>
        <p>
          Nos termos do art. 18 da LGPD, você pode solicitar a confirmação da existência de
          tratamento, o acesso, a correção, a anonimização ou a eliminação dos seus dados, além de
          revogar o consentimento a qualquer momento. Para isso, escreva para{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
      <Link className="blog__card-link" to="/">← Voltar para a página inicial</Link>
    </article>
  )
}
