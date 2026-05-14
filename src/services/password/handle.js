import permittedCharacters from "./utils/permitted-characters.js";
import chalk from "chalk";

async function handle() {

  let characters = [];
  let password = "";

  const passwordLength = process.env.PASSWORD_LENGTH;

  characters = await permittedCharacters();

  for (let i = 0; i < passwordLength; i++) {

    const index = Math.floor(Math.random() * characters.length);

    password += characters[index];

  }

  // VERIFICA FORÇA DA SENHA
  let strength = "";

  if (passwordLength <= 5) {
    strength = chalk.red("FRACA");
  }

  else if (passwordLength <= 10) {
    strength = chalk.yellow("MÉDIA");
  }

  else {
    strength = chalk.green("FORTE");
  }

  console.log(chalk.blue("\nForça da senha:"), strength);

  return password;
}

export default handle;
