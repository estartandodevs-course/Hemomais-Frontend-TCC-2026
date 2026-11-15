import { Link } from 'react-router'
import './styles.css'
import { Icon } from '@iconify/react';
import { Button } from '@/components/modules/button';



export function Header() {
  return (

    <header className="header-root">

      <Link to="/" className="header-logo">
        <img src="img/logo.png" alt="Logo hemo+" />
      </Link>

      <div className='action-header'>
      <div className='button-header'>
      <Button variant="primary" type="button" className='button-header'>
        Entrar
      </Button>
      </div>

      <div className='icone-header'>
      <Icon icon="mdi:menu" width="44" height="44" />
    </div>
    </div>
    </header>
  )
}
