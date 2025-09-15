<script>
  import Header from "./components/header.svelte";
  import Footer from "./components/footer.svelte";
  import { Router, Route } from "svelte5-router";
  import Accueil from "./pages/accueil.svelte";
  import Catalogue from "./pages/catalogue.svelte";
  import DetailArbre from "./pages/detail-arbre.svelte";
</script>

<Header />
<main>
  <Router>
    <Route path="/" component={Accueil} />
    <Route path="/connexion" />
    <Route path="/catalogue" component={Catalogue} />
    <Route path="/trees/:id">
      {#snippet children(params)}
        <DetailArbre {params} />
      {/snippet}
    </Route>
  </Router>
</main>
<Footer />

<style>
  main {
    min-height: 80vh;
    background: #f0ecdd;
  }
</style>
