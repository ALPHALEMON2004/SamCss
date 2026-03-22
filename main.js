
const colors = {
  red: "red",
  blue: "blue",
  yellow: "yellow",
  green: "green",
  black: "black",
  white: "white",
  gray: "gray",
  pink: "pink",
  purple: "purple",
};

const utilities = {
  
  p: (el, v) => el.style.padding = v + "px",
  m: (el, v) => el.style.margin = v + "px",

  
  w: (el, v) => el.style.width = v + "px",
  h: (el, v) => el.style.height = v + "px",

  
  bg: (el, v) => el.style.backgroundColor = colors[v] || v,

  text: (el, v) => {
    if (!isNaN(v)) {
      el.style.fontSize = v + "px";
    } else if (v === "center") {
      el.style.textAlign = "center";
    } else if (v === "left") {
      el.style.textAlign = "left";
    } else if (v === "right") {
      el.style.textAlign = "right";
    } else {
      el.style.color = colors[v] || v;
    }
  },


  border: (el, v) => el.style.border = v + "px solid black",
  radius: (el, v) => el.style.borderRadius = v + "px",

  
  flex: (el) => el.style.display = "flex",
  block: (el) => el.style.display = "block",
  inline: (el) => el.style.display = "inline",

  justify: (el, v) => {
    if (v === "center") el.style.justifyContent = "center";
    if (v === "between") el.style.justifyContent = "space-between";
    if (v === "around") el.style.justifyContent = "space-around";
  },

  items: (el, v) => {
    if (v === "center") el.style.alignItems = "center";
    if (v === "start") el.style.alignItems = "flex-start";
    if (v === "end") el.style.alignItems = "flex-end";
  },

 
  bold: (el) => el.style.fontWeight = "bold",
  italic: (el) => el.style.fontStyle = "italic",

  
  relative: (el) => el.style.position = "relative",
  absolute: (el) => el.style.position = "absolute",

  top: (el, v) => el.style.top = v + "px",
  left: (el, v) => el.style.left = v + "px",
  right: (el, v) => el.style.right = v + "px",
  bottom: (el, v) => el.style.bottom = v + "px",

 
  shadow: (el) => {
    el.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  },

 
  pointer: (el) => el.style.cursor = "pointer",
};


function applySamStyles() {
  const elements = document.querySelectorAll("*");

  elements.forEach(el => {
    const classes = [...el.classList];

    classes.forEach(cls => {
      if (!cls.startsWith("sam-")) return;

      const parts = cls.split("-");
      const key = parts[1];
      const value = parts[2];

      const handler = utilities[key];

      if (handler) {
        handler(el, value);
      } else {
        console.warn("Unknown utility:", cls);
      }


      el.classList.remove(cls);
    });
  });
}


document.addEventListener("DOMContentLoaded", () => {
  console.log("SamTailwind Loaded ");
  applySamStyles();
});