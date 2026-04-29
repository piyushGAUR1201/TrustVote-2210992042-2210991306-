import { expect } from "chai";
import hre from "hardhat";

describe("Voting Contract", function () {
  let voting, admin, voter1, voter2;

  beforeEach(async function () {
    [admin, voter1, voter2] = await hre.ethers.getSigners();
    voting = await hre.ethers.deployContract("Voting");
  });

  it("Should set the right admin", async function () {
    expect(await voting.admin()).to.equal(admin.address);
  });

  it("Should allow admin to add candidates", async function () {
    const tx = await voting.addCandidate("Alice");
    await tx.wait();
    
    const candidate = await voting.candidates(1);
    expect(candidate.name).to.equal("Alice");
    expect(candidate.voteCount).to.equal(0n);
  });

  it("Should allow a voter to cast a vote", async function () {
    await (await voting.addCandidate("Alice")).wait();
    await (await voting.connect(voter1).vote(1)).wait();
    const candidate = await voting.candidates(1);
    expect(candidate.voteCount).to.equal(1n);
  });

  it("Should not allow double voting", async function () {
    await (await voting.addCandidate("Alice")).wait();
    await (await voting.connect(voter1).vote(1)).wait();
    await expect(voting.connect(voter1).vote(1)).to.be.revertedWith("You have already voted");
  });
});
