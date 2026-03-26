function Contato() {
    function handleSubmit(e) {
      e.preventDefault()
      alert('Mensagem enviada com sucesso!')
    }
  
    return (
      <section className="page">
        <h2>Contato</h2>
        <p>Preencha o formulário abaixo para entrar em contato conosco.</p>
  
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nome
            <input type="text" placeholder="Digite seu nome" required />
          </label>
  
          <label>
            Email
            <input type="email" placeholder="Digite seu email" required />
          </label>
  
          <label>
            Mensagem
            <textarea placeholder="Digite sua mensagem" rows="5" required></textarea>
          </label>
  
          <button type="submit">Enviar</button>
        </form>
      </section>
    )
  }
  
  export default Contato