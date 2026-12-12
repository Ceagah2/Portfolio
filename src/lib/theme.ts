export type Theme = "light" | "dark" | "system";
export const themeKey = "ceagah.theme";
// Executar antes da primeira pintura. Nenhum dado do usuário é interpolado.
export const themeInit = `try{const t=localStorage.getItem("${themeKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;
