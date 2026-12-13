window.DIPLOMAS_REGISTRY = [
  { id: "but_mmi", title: "B.U.T. MMI (Par défaut)", file: "but_mmi_data.js" },
  { id: "but_rt", title: "B.U.T. Réseaux et Télécommunications", file: "but_rt_data.js" },
  { id: "but_info", title: "B.U.T. Informatique", file: "but_info_data.js" }
];
window.DEFAULT_DIPLOMA_ID = "but_mmi";
window.DIPLOMAS_DATA = {};

window.loadDiplomaScript = function(fileUrl, callback) {
  const script = document.createElement("script");
  script.src = fileUrl;
  script.onload = callback;
  script.onerror = () => alert("Impossible de charger le fichier de données: " + fileUrl);
  document.head.appendChild(script);
};
