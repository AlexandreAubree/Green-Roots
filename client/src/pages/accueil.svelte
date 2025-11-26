<script>
  document.addEventListener("DOMContentLoaded", function () {
    const bouton = document.querySelector(".hero-text button");
    bouton.addEventListener("click", function () {
      window.location.href = "/catalogue";
    });
  });
</script>

<main>
  <section class="hero">
    <div class="hero-text">
      <h1>Et si, avec un simple clic, vous pouviez replanter la planète ?</h1>
      <button>Acheter un arbre</button>
    </div>
  </section>

  <section class="a-propos">
    <!-- Bloc gauche : titre + logo -->
    <div class="apropos-gauche">
      <img src="/logo2.png" alt="Logo Green Roots" class="logo-apropos" />
      <h2>À propos<br />de Green Roots</h2>
    </div>
    <p>
      Green Roots est une plateforme solidaire qui permet, en quelques clics, de
      participer à la reforestation. Notre mission est simple : donner à chacun
      la possibilité d’agir concrètement pour la planète en finançant la
      plantation d’arbres. Chaque arbre acheté contribue à des projets locaux et
      durables, menés avec des partenaires de confiance et des communautés
      engagées. Au-delà du geste écologique, il s’agit aussi de soutenir la
      biodiversité, de lutter contre le réchauffement climatique et d’offrir un
      avenir plus vert aux générations futures. Avec Green Roots, vous devenez
      acteur du changement : un clic, un arbre, une action qui compte 🌍🌱
    </p>
  </section>

  <section class="partenaires">
    <h2>Nos partenaires</h2>
    <div class="partenaires-logos">
      <img src="partenaire-eco-green.png" alt="Partenaire Eco-green" />
      <img src="partenaire-greenlife.png" alt="Partenaire Greenlife" />
      <img
        src="partenaire-renewable-energy.png"
        alt="Partenaire Renewable-energy"
      />
    </div>
  </section>
</main>

<style>
  .hero {
    position: relative;
    width: 100%;
    height: 50vh;
    min-height: 100px;
    background: url("/banniere.png") center center / cover no-repeat;
    background-color: var(--color-taupe-light);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 5rem;
    text-align: left;
    box-sizing: border-box;
  }

  .hero-text {
    position: relative;
    color: var(--color-text);
    max-width: 600px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .hero-text h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  .hero-text button {
    background: #525734;
    color: white;
    border: none;
    padding: 1rem 1.8rem;
    border-radius: 25px;
    font-size: 1rem;
    cursor: pointer;
    align-self: center;
    margin-top: 1rem;
  }

  .hero-text button:hover {
    background: #1e3a1e;
    transform: translateY(-2px);
  }

  .a-propos {
    display: flex;
    align-items: center;
    gap: 3rem;
    padding: 1.5rem 3rem;
    background: #e8e4dc;
    font-family: Arial, sans-serif;
    color: #2e4d2c;
  }

  .apropos-gauche {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .apropos-gauche h2 {
    font-size: 1.4rem;
    margin: 0;
  }

  .logo-apropos {
    max-width: 100px;
    height: auto;
    margin: 0;
    display: block;
  }

  .a-propos p {
    line-height: 1.6;
    text-align: justify;
    font-size: 1rem;
    margin: 1.5rem 0 0 0;
    max-width: 1400px;
  }

  .partenaires {
    padding: 1.5rem 1.5rem 4rem;
    background: #dbd5c1;
  }

  .partenaires-logos {
    display: flex;
    justify-content: center;
    gap: 12rem;
    flex-wrap: wrap;
  }

  .partenaires-logos img {
    width: 110px;
    margin: 0rem;
  }

  .partenaires-logos img:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    cursor: pointer;
  }

  .partenaires h2 {
    text-align: center;
    font-size: 2rem;
    color: #2e4d2c;
    margin-bottom: 2rem;
  }

  /* --- Tablette --- */
  @media (max-width: 1024px) {
    .hero {
      justify-content: center;
      padding-left: 1rem;
      text-align: center;
    }

    .hero-text {
      max-width: 90%;
    }

    .hero-text h1 {
      font-size: 3rem;
    }

    .a-propos {
      flex-direction: column;
      gap: 2rem;
      text-align: center;
    }

    .a-propos h2 {
      font-size: 1.8rem;
    }

    .partenaires-logos img {
      width: 100px;
    }
  }

  /* --- Smartphone --- */
  @media (max-width: 768px) {
    .hero-text h1 {
      font-size: 1.8rem;
      line-height: 1.4;
    }

    .hero-text button {
      font-size: 0.9rem;
      padding: 0.8rem 1.2rem;
      margin-top: 1rem;
    }

    .a-propos {
      padding: 1.5rem;
    }

    .a-propos h2 {
      font-size: 1.5rem;
    }

    .a-propos p {
      font-size: 0.9rem;
    }

    .partenaires {
      padding: 1.5rem;
    }

    .partenaires-logos {
      flex-direction: row;
      justify-content: center;
      flex-wrap: wrap;
      gap: 2rem;
    }

    .partenaires-logos img {
      width: 70px;
    }
  }
</style>