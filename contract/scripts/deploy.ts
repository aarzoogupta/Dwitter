import { network } from "hardhat";

async function main() {
  // Hardhat v3 way
  const { ethers } = await network.connect();

  const Dwitter = await ethers.getContractFactory(
    "Dwitter"
  );

  const dwitter = await Dwitter.deploy();

  await dwitter.waitForDeployment();

  console.log(
    "Dwitter deployed to:",
    await dwitter.getAddress()
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
