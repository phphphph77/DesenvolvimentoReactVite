import Card from '../components/Card'
import narutoImg from '../assets/naruto.png'

function Home() {
  const cards = [
    {
      imagem: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      titulo: 'Equipe Qualificada',
      descricao: 'Profissionais preparados para desenvolver soluções modernas com eficiência e qualidade.',
    },
    {
      imagem: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      titulo: 'Planejamento',
      descricao: 'Projetos organizados com foco em estrutura, usabilidade e melhor experiência para o usuário.',
    },
    {
      imagem: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      titulo: 'Tecnologia',
      descricao: 'Utilização de ferramentas atuais para criar aplicações responsivas e bem estruturadas.',
    },
  ]

  return (
    <section className="home-page">
      <div className="hero hero-home">
        <div className="hero-text">
          <span className="hero-tag">Projeto React + Vite</span>
          <h2>Bem-vindo ao projeto</h2>
          <p>
            Esta aplicação foi desenvolvida com foco em componentização, rotas,
            organização visual e responsividade para diferentes dispositivos.
          </p>
        </div>

        <div className="banner-box">
          <img src={narutoImg} alt="Imagem principal do projeto" className="banner-home" />
        </div>
      </div>

      <div className="home-info">
        <h3>Destaques</h3>
        <p>
          Naruto Flamenguista
        </p>
      </div>

      <div className="cards-grid">
        {cards.map((item, index) => (
          <Card
            key={index}
            imagem={item.imagem}
            titulo={item.titulo}
            descricao={item.descricao}
          />
        ))}
      </div>
    </section>
  )
}

export default Home