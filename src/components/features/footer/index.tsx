import { Link } from 'react-router'
import { Icon } from '@iconify/react'
import './styles.css'

export function Footer() {
  return (
    <footer className="footer-root">

      <section className='footer-brand'>
      <Link to="/" className="footer-logo">
        <img src="img/logo.png" alt="logo hemo+" />
      </Link>

      <p>Sua doação faz a diferença.</p>
        <p>Volte a doar e continue salvando vidas!</p>
      </section>

        <section className='footer-column'>
          <h3>Institucional</h3>

        <ul>
          <li><a href="#">Sobre o Hemo+</a></li>
          <li><a href="#">Termos de uso</a></li>
          <li><a href="#">Privacidade</a></li>
          <li><a href="#">Perguntas frequentes</a></li>
        </ul>
        </section>

        <section className='footer-column'>
          <h3>Navegação</h3>

        <ul>
          <li><a href="#">Quando posso doar?</a></li>
          <li><a href="#">Onde você quer doar?</a></li>
          <li><a href="#">Para hemocentros</a></li>
        </ul>
      </section>

      <section className='footer-column'>
        <h3>Contato</h3>

        <ul>
          <li>
          <a href="mailto:contato@hemo+.com">
              <Icon icon="mdi:email-outline" />
            contato@hemo+.com
            </a>
            </li>

          <li>
              <Icon icon="mdi:map-marker-outline" />
            Brasil
          </li>
          <li>
            <Icon icon="mdi:card-account-details-outline" />
            CNPJ 00.000.000/0001-00
          </li>
        </ul>
      </section>

      <div className='footer-copyright'>
      <small>© 2026 Hemo+. Todos os direitos reservados.</small>
      </div>

    </footer>
  )
}
