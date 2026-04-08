// 1. Elementləri seçirik
const cardsContainer = document.getElementById("allCars");
const productCarCount = document.getElementById("productCarCount");
const brandSelect = document.getElementById("brandSelect");
const modelSelect = document.getElementById("modelSelect");
const showBTN = document.getElementById("showBTN");
const toggleBtn = document.getElementById('toggle-btn');
const extraFilters = document.getElementById('extra-filters');
const btnText = document.getElementById('btn-text');

// 2. Avtomobilləri ekrana çıxaran funksiya (Dinamik data qəbul edir)
function renderCars(dataArray = data) {
    cardsContainer.innerHTML = "";
    let empty = "";
    let count = 0;

    dataArray.forEach(function (item) {
        count++;
        empty += `
            <div class="w-full bg-white shadow-lg rounded-xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300">
                <div class="relative h-48 w-full">
                    <img class="w-full h-full object-cover" src="${item.images}" alt="${item.brand}">
                    <div class="absolute top-3 right-3 cursor-pointer w-8 h-8 flex items-center justify-center group car-like-btn">
                        <i class="fa-regular fa-heart text-white text-2xl drop-shadow-md"></i>
                    </div>
                </div>
                <div class="p-4">
                    <div class="text-2xl font-bold">${item.price} <span class="text-lg">${item.currency}</span></div>
                    <div class="text-gray-800 font-medium mt-1">${item.brand} ${item.model}</div>
                    <div class="text-gray-500 text-sm mt-1">${item.year}, ${item.engine} L, ${item.odometer}</div>
                    <div class="text-gray-400 text-xs mt-3">${item.city}, ${item.dates}</div>
                </div>
            </div>
        `;
    });

    cardsContainer.innerHTML = empty;
    productCarCount.innerText = `${count} elan`;
}

// İlkin yüklənmə
renderCars();

// 3. Brandları Render et
function renderBrands() {
    let brands = data.map(item => item.brand);
    let uniqueBrand = Array.from(new Set(brands));
    let empty = "";
    uniqueBrand.forEach(item => {
        empty += `<option value="${item}">${item}</option>`;
    });
    brandSelect.innerHTML += empty;
}
renderBrands();

// 4. Marka dəyişəndə modelləri gətir
brandSelect.onchange = function () {
    let value = brandSelect.value;
    let models = data.filter(item => item.brand === value);
    let modelss = Array.from(new Set(models.map(item => item.model)));

    let empty = "<option value='' disabled selected>Model</option>";
    modelss.forEach(item => {
        empty += `<option value="${item}">${item}</option>`;
    });
    modelSelect.innerHTML = empty;
};

// 5. Curerncy Brands
const currencySelect = document.getElementById("currencySelect");

function renderCurrency() {

    let currencies = data.map(item => item.currency);


    let uniqueCurrency = Array.from(new Set(currencies));

    let empty = "";
    uniqueCurrency.forEach(item => {
        empty += `<option value="${item}">${item}</option>`;
    });

    currencySelect.innerHTML = empty;
}

renderCurrency();

// 6. Bant type filter 

const banSelect = document.getElementById("banSelect");


function renderBanTypes() {

    let carBanTypes = data.map(item => item.banType);


    let uniqueBan = Array.from(new Set(carBanTypes));

    let empty = "<option value='' disabled selected>Ban növü</option>";

    uniqueBan.forEach(item => {
        empty += `<option value="${item}">${item}</option>`;
    });

    banSelect.innerHTML = empty;
}

renderBanTypes();

// 7. Illere gore 
const yearMinSelect = document.getElementById("yearMinSelect");
const yearMaxSelect = document.getElementById("yearMaxSelect");

function renderYears() {
    // 1. Data-dakı bütün illəri yığırıq
    let years = data.map(item => item.year);

    // 2. Unikal illəri seçirik və böyükdən kiçiyə sıralayırıq (Turbo.az-da olduğu kimi)
    let uniqueYears = Array.from(new Set(years)).sort((a, b) => b - a);

    // 3. Min il üçün optionlar
    let minOptions = "<option value='' disabled selected>İl, min</option>";
    // 4. Max il üçün optionlar
    let maxOptions = "<option value='' disabled selected>İl, max</option>";

    uniqueYears.forEach(year => {
        minOptions += `<option value="${year}">${year}</option>`;
        maxOptions += `<option value="${year}">${year}</option>`;
    });

    yearMinSelect.innerHTML = minOptions;
    yearMaxSelect.innerHTML = maxOptions;
}

// 8. City filtr
const citySelect = document.getElementById("citySelect");

function renderCity() {
    let cities = data.map(item => item.city);
    let uniqueCity = Array.from(new Set(cities));
    let empty = "<option  disabled selected>Şəhər</option>";
    uniqueCity.forEach(item => {
        empty += `<option value="${item}">${item}</option>`;
    });

    citySelect.innerHTML = empty;

}
renderCity();


renderYears();


//9. Sort elemek 




// * NameStatus secmek

// const carStatusRadios = document.getElementsByName("car_status");
//  let filteredCars = data.filter(function(item){
//     let markaMatch = marka === ""|| item.brand === marka;
//     let modelMatch
//  })


showBTN.onclick = function () {
    // Bütün seçilmiş dəyərləri alırıq
    const marka = brandSelect.value;
    const modelValue = modelSelect.value;
    const city = citySelect.value;
    const ban = banSelect.value;
    const minYear = yearMinSelect.value;
    const maxYear = yearMaxSelect.value;

    const filteredCars = data.filter(function (item) {
        // 1. Marka yoxlaması
        const markaMatch = marka === "" || item.brand === marka;

        // 2. Model yoxlaması (Model seçilməyibsə və ya placeholderdədirsə)
        const modelMatch = modelValue === "" || modelValue === "Model" || item.model === modelValue;

        // 3. Şəhər yoxlaması
        const cityMatch = city === "" || city === "Şəhər" || item.city === city;

        // 4. Ban növü yoxlaması
        const banMatch = ban === "" || ban === "Ban növü" || item.banType === ban;

        // 5. İl aralığı yoxlaması (Number-ə çeviririk ki, riyazi müqayisə düz olsun)
        const carYear = Number(item.year);
        const minYearMatch = minYear === "" ? true : carYear >= Number(minYear);
        const maxYearMatch = maxYear === "" ? true : carYear <= Number(maxYear);

        // Bütün şərtlər ödənməlidir (AND məntiqi)
        return markaMatch && modelMatch && cityMatch && banMatch && minYearMatch && maxYearMatch;
    });

    console.log("Tapılan elan sayı:", filteredCars.length);

    // Tapılan siyahını funksiyaya göndəririk
    renderCars(filteredCars);
};



// 6. Daha çox filtr (Aç/Bağla)
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        extraFilters.classList.toggle('hidden');
        if (extraFilters.classList.contains('hidden')) {
            btnText.innerText = "Daha çox filtr";
        } else {
            btnText.innerText = "Gizlə";
        }
    });
};