import { Command } from "commander";
import { doctorCommand } from "./commands/doctor.js";

export function createCli(): Command {
  const program = new Command();

  program
    .name("naep")
    .description("Nebiyu AI Engineering Platform CLI")
    .version("0.1.0");

  program.addCommand(doctorCommand());

  return program;
}
