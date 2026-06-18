import axios from "axios";

const trendingCollections = document.getElementById("collections");
const topCreators = document.getElementById("creators");
const browseCategories = document.getElementById("browse");
const discoverNFTs = document.getElementById("nfts");

const getCreatorById = function (creators, id) {
  return creators.find((creator) => creator.id === id);
};

const renderCollection = function (collection, creator) {
  trendingCollections.insertAdjacentHTML(
    "beforeend",
    `
      <div class=" xl:w-82.5 md:w-77">
        <img src="${collection.images[0]}" alt="${collection.name}" class="w-full rounded-[20px]"/>

        <div class="flex gap-3.75 mt-3.75">
          <img src="${collection.images[1]}" alt="${collection.name}" class="xl:w-25 md:w-23 rounded-[20px]"/>
          <img src="${collection.images[2]}" alt="${collection.name}" class="xl:w-25 md:w-23 rounded-[20px]"/>

          <div class="bg-purple rounded-[20px] xl:w-25 md:w-23 flex justify-center items-center">
            <span class="font-space font-bold text-[22px]">${collection.total_items}+</span>
          </div>
        </div>

        <h3 class="mt-3.75 font-semibold text-[22px]">${collection.name}</h3>

        <div class="flex items-center gap-3 mt-2.5">
          <img src="${creator.image}" alt="${creator.name}" class="w-6 h-6 rounded-full"/>
          <span>${creator.name}</span>
        </div>
      </div>
      `,
  );
};

const renderCreator = function (creator, index) {
  topCreators.insertAdjacentHTML(
    "beforeend",
    `
    <article class="bg-card relative h-59.5 xl:w-60 rounded-[20px] py-5 text-center  grid w-78.75">
      <span class="bg-background text-secondary font-space absolute top-4.5 left-5 flex w-7.5 items-center justify-center rounded-[20px]">
        ${index + 1}
      </span>
      <div>
        <img
          class="mx-auto w-15 md:w-30"
          src="${creator.image}"
          alt="${creator.name}"
        />

        <h3 class="mt-5 text-[16px] xl:text-[22px] font-semibold">${creator.name}</h3>

        <div class="mt-1.25 flex justify-center gap-2.5">
          <span class="text-secondary">Total Sales:</span>
          <span class="font-space">${creator.total_sales} ${creator.currency}</span>
        </div>
      </div>
      
    </article>
    `,
  );
};
const renderCategory = function (category) {
  browseCategories.insertAdjacentHTML(
    "beforeend",
    `
    <article class="overflow-hidden rounded-[20px] bg-card cursor-pointer w-full xl:w-60 md:w-34 ">
      <div class="relative">
        <img src="${category.image}" alt="${category.name}" class="w-full"/>
        <div class="absolute inset-0 backdrop-blur-[7px] flex items-center justify-center">
          <img src="${category.icon}" alt="${category.name}" class="w-20"/>
        </div>
      </div>

      <div class="py-5 px-7.5">
        <h3 class="font-semibold xl:text-[22px] text-[16px]">${category.name}</h3>
      </div>
      
    </article>
    `,
  );
};
const renderNFT = function (nft, creator) {
  discoverNFTs.insertAdjacentHTML(
    "beforeend",
    `
    <article class="w-full xl:w-82.5 xl:h-117.25 bg-card rounded-[20px] overflow-hidden">
      <img src="${nft.image}" alt="${nft.name}" class="w-full object-cover h-73.75"/>
      <div class="px-7.5 py-5">
        <h3 class="font-semibold text-[22px] leading-[140%]">${nft.name}</h3>
        <div class="flex items-center gap-3 mt-1.25">
          <img src="${creator.image}" alt="${creator.name}" class="rounded-full w-6 h-6"/>
          <span class="font-space">${creator.name}</span>
        </div>

        <div class="font-space flex justify-between mt-6.75">
          <div>
            <p class="text-secondary text-[12px]">Price</p>
            <span>${nft.price.amount} ETH</span>
          </div>

          <div>
            <p class="text-secondary text-[12px]">Highest Bid</p>
            <span>${nft.highest_bid.amount} wETH</span>
          </div>
        </div>
      </div>
    </article>
    `,
  );
};

const renderAllCollections = function (collections, creators) {
  trendingCollections.innerHTML = "";

  let collectionsToRender;

  if (window.innerWidth >= 1280) {
    collectionsToRender = collections;
  } else if (window.innerWidth >= 768) {
    collectionsToRender = collections.slice(0, 2);
  } else {
    collectionsToRender = collections.slice(0, 1);
  }

  collectionsToRender.forEach((collection) => {
    const creator = getCreatorById(creators, collection.creator_id);
    renderCollection(collection, creator);
  });
};

const renderAllCreators = function (creators) {
  creators.forEach((creator, index) => {
    renderCreator(creator, index);
  });
};

const renderAllCategories = function (categories) {
  categories.forEach((category) => {
    renderCategory(category);
  });
};

const renderAllNFTs = function (nfts, creators) {
  discoverNFTs.innerHTML = "";

  let nftsToRender;

  if (window.innerWidth >= 1280) {
    nftsToRender = nfts;
  } else if (window.innerWidth >= 768) {
    nftsToRender = nfts.slice(0, 2);
  } else {
    nftsToRender = nfts.slice(0, 1);
  }

  nftsToRender.forEach((nft) => {
    const creator = getCreatorById(creators, nft.creator_id);
    renderNFT(nft, creator);
  });
};

const fetchData = async function () {
  try {
    const res = await axios.get(
      "https://raw.githubusercontent.com/mmhosseinzadeh9190/mft-final/refs/heads/main/assets/data/data.json",
    );

    const collections = res.data.collections;
    const creators = res.data.creators;
    const categories = res.data.categories;
    const nfts = res.data.nfts;

    renderAllCollections(collections, creators);
    renderAllCreators(creators);
    renderAllCategories(categories);
    renderAllNFTs(nfts, creators);

    window.addEventListener("resize", () => {
      renderAllCollections(collections, creators);
      renderAllNFTs(nfts, creators);
    });
  } catch (err) {
    console.error("Error fetching data:", err.message);
  }
};
fetchData();

const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");

let totalSeconds = 60 * 60 * 60 - 1;

const timer = setInterval(() => {
  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  hoursEl.textContent = String(hours).padStart(2, "0");

  minutesEl.textContent = String(minutes).padStart(2, "0");

  secondsEl.textContent = String(seconds).padStart(2, "0");

  totalSeconds--;

  if (totalSeconds < 0) {
    clearInterval(timer);
  }
}, 1000);

const navbar = document.querySelector("#navbar");
window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.remove("py-6");
    navbar.classList.add("py-5");
  } else {
    navbar.classList.remove("py-5");
    navbar.classList.add("py-6");
  }
});

const menuBtn = document.querySelector("#menu-btn");
const mobileNav = document.querySelector("#mobile-nav");

menuBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("hidden");
});

const scrollTopBtn = document.querySelector("#scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
    scrollTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollTopBtn.classList.remove("opacity-100", "visible");
    scrollTopBtn.classList.add("opacity-0", "invisible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
