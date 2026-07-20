import figlet from "figlet";

async function doStuff() {
  const text = await figlet.text("Shivraj");
  console.log(text);
}

doStuff();