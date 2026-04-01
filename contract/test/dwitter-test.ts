import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();
describe("Dwitter", function () {
  it("should return the username", async function () {


    const Dwitter = await ethers.getContractFactory("Dwitter");
    const [user1, user2] = await ethers.getSigners();

    const dwitter = await Dwitter.deploy();
    await dwitter.waitForDeployment();

    await dwitter.signup("aarzoo", "Aarzoo", "some bio", "some url");

    const username = await dwitter.usernames(user1.address);
    const userFromAddress = await dwitter.getUser(user1.address);
    expect(userFromAddress.username).to.equal("aarzoo");
    expect(userFromAddress.name).to.equal("Aarzoo");
    expect(userFromAddress.bio).to.equal("some bio");
    expect(userFromAddress.avatar).to.equal("some url");

    expect(username).to.equal("aarzoo");
    await expect(dwitter.signup("", "", "", "")).to.be.revertedWith("User already exists!");

    
    await expect(dwitter.connect(user2).signup("aarzoo", "Aarzoo", "some other bio", "xyz url")).to.be.revertedWith("User with same username already exists!");

  });
});