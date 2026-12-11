const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("JFCToken (JFC Coin)", function () {
  const INITIAL_SUPPLY = ethers.parseUnits("10000000", 18);
  const MAX_SUPPLY = ethers.parseUnits("100000000", 18);

  async function deployJFCTokenFixture() {
    const [owner, user1, user2] = await ethers.getSigners();
    const JFCToken = await ethers.getContractFactory("JFCToken");
    const token = await JFCToken.deploy(owner.address);
    await token.waitForDeployment();

    return { token, owner, user1, user2 };
  }

  describe("Deployment", function () {
    it("Should set the right name, symbol, and owner", async function () {
      const { token, owner } = await deployJFCTokenFixture();
      expect(await token.name()).to.equal("JFC Coin");
      expect(await token.symbol()).to.equal("JFC");
      expect(await token.owner()).to.equal(owner.address);
    });

    it("Should mint the initial 10M JFC supply to the owner", async function () {
      const { token, owner } = await deployJFCTokenFixture();
      expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
      expect(await token.balanceOf(owner.address)).to.equal(INITIAL_SUPPLY);
    });
  });

  describe("Minting & Supply Cap", function () {
    it("Should allow the owner to mint up to MAX_SUPPLY", async function () {
      const { token, user1 } = await deployJFCTokenFixture();
      const mintAmount = ethers.parseUnits("5000", 18);

      await token.mint(user1.address, mintAmount);
      expect(await token.balanceOf(user1.address)).to.equal(mintAmount);
    });

    it("Should revert if minting exceeds MAX_SUPPLY", async function () {
      const { token, user1 } = await deployJFCTokenFixture();
      const excessAmount = MAX_SUPPLY - INITIAL_SUPPLY + 1n;

      await expect(
        token.mint(user1.address, excessAmount)
      ).to.be.revertedWith("Exceeds JFC MAX_SUPPLY");
    });

    it("Should revert if a non-owner tries to mint", async function () {
      const { token, user1 } = await deployJFCTokenFixture();
      const mintAmount = ethers.parseUnits("100", 18);

      await expect(
        token.connect(user1).mint(user1.address, mintAmount)
      ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
    });
  });

  describe("Transfers & Burning", function () {
    it("Should transfer tokens between accounts", async function () {
      const { token, owner, user1 } = await deployJFCTokenFixture();
      const amount = ethers.parseUnits("250", 18);

      await token.transfer(user1.address, amount);
      expect(await token.balanceOf(user1.address)).to.equal(amount);
      expect(await token.balanceOf(owner.address)).to.equal(INITIAL_SUPPLY - amount);
    });

    it("Should allow token holders to burn their tokens", async function () {
      const { token, owner } = await deployJFCTokenFixture();
      const burnAmount = ethers.parseUnits("1000", 18);

      await token.burn(burnAmount);
      expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY - burnAmount);
    });
  });

  describe("Pausable Emergency Controls", function () {
    it("Should block transfers when paused and allow them when unpaused", async function () {
      const { token, user1 } = await deployJFCTokenFixture();
      const amount = ethers.parseUnits("100", 18);

      await token.pause();

      await expect(
        token.transfer(user1.address, amount)
      ).to.be.revertedWithCustomError(token, "EnforcedPause");

      await token.unpause();
      await token.transfer(user1.address, amount);
      expect(await token.balanceOf(user1.address)).to.equal(amount);
    });
  });
});
