<template>
  <!-- eslint-disable -->
  <div id="app">
    <router-view />
  </div>
</template>
<script>
/* eslint-disable */
export default {
  components: {
  },
};
</script>
<style lang="css">

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    font-size: 15px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: start;
      min-height: 100vh;
        min-width: 100vw;
        width: 100vw;
        height: 100vh;
        box-sizing: border-box;
        
        padding: 0 !important;
        margin: 0 !important;
      }
      
      /* .cardCss {
                      background: Radial-gradient(
                        circle at right,
                        rgb(141, 35, 80) 1%,
                        #080860 100%
                      );
                      
                      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
                      } */
      
      .full-width {
        width: 100% !important;
      }
      
      .full-height {
        height: 100% !important;
      }
      
      .full-screen {
        width: 100vw !important;
        height: 100vh !important;
        min-height: 100vh !important;
        min-width: 100vw !important;
}
body{
  background-color: white;
}
</style>