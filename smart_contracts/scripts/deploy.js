import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const voting = await hre.ethers.deployContract("Voting");
  await voting.waitForDeployment();
  
  const address = await voting.getAddress();
  console.log("Voting contract deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
