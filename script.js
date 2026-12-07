
const scholarships = [
    {
        name: "Russian Government Scholarship",
        country: "Russia",
        level: "Undergraduate",
        description:
            "A government-funded quota programme that allows international students to study at participating Russian universities.",

        funding:
            "Tuition fee coverage for the approved programme. A preparatory Russian-language course may be included when assigned. Dormitory accommodation may be available. A stipend is generally provided under applicable rules, but the amount is not the same at every university.",

        eligibility:
            "Foreign applicants who meet the academic and other requirements of the programme. Applicants must follow the selection or nomination process applicable to their country. University-specific entrance requirements may also apply.",

        documents: [
            "Valid passport",
            "School certificates and mark sheets",
            "Academic transcripts",
            "Medical documents, if requested",
            "Photograph",
            "Application forms and other documents requested by the university"
        ],

        process:
            "Applicants generally register through the official Education in Russia platform or follow the instructions of the relevant Russian selection authority. They select universities and programmes, submit documents and complete the required selection process. Final admission depends on the applicable quota and university decision.",

        limitations:
            "International travel, visa expenses, personal expenses and some additional university charges may not be covered. Dormitory availability and stipend amounts should be confirmed with the university.",

        deadline:
            "The application period and selection schedule can differ by country and year. Check the latest official announcement.",

        official:
            "https://education-in-russia.com/"
    },

    {
        name: "Chinese Government Scholarship (CSC)",
        country: "China",
        level: "Undergraduate",
        description:
            "A Chinese government scholarship programme supporting international students at selected Chinese universities.",

        funding:
            "The standard full-scholarship package generally includes tuition fees, free university accommodation or an accommodation subsidy, medical insurance and a monthly undergraduate stipend of CNY 2,500.",

        eligibility:
            "Applicants must generally be non-Chinese citizens in good health and hold a high-school qualification. For undergraduate applications, the commonly stated age limit is under 25. Academic performance, language requirements and university admission conditions also apply.",

        documents: [
            "Valid passport",
            "High-school certificate and mark sheets",
            "Academic transcripts",
            "Study plan or personal statement",
            "Physical examination form, if required",
            "Recommendation letters, if requested",
            "Language proficiency documents",
            "Other documents requested by the university or embassy"
        ],

        process:
            "Applicants first identify the correct scholarship route and eligible university. Depending on the route, they may apply through the Chinese embassy or a university. They complete the online application, upload documents and follow the required admission and selection procedure.",

        limitations:
            "Not every university or undergraduate programme is available under every CSC route. Some programmes are taught in Chinese and may require HSK or preparatory language study. International travel expenses are not necessarily covered.",

        deadline:
            "Deadlines differ between Type A, university routes and institutions. Always check the current application notice.",

        official:
            "https://www.campuschina.org/"
    },

    {
        name: "Italy Regional DSU Scholarship",
        country: "Italy",
        level: "Undergraduate",
        description:
            "A regional need-based scholarship for students enrolled in Italian universities. International students can apply if they meet the relevant economic and academic conditions.",

        funding:
            "Benefits can include a monetary grant, free or subsidised meals, accommodation or housing support, and university fee exemptions. The exact amount depends on the region, family economic situation and student category. In the 2026–27 DSU Toscana call, amounts and services vary by income band and resident, commuter or non-resident status.",

        eligibility:
            "Students enrolled or applying for enrolment at an eligible university who meet the regional income and merit requirements. International students generally need documents proving family income and assets from their home country, prepared in the required format.",

        documents: [
            "Passport and identity documents",
            "Family income certificates",
            "Family asset and property documents",
            "Family composition certificate",
            "Translations and legalisation or apostille where required",
            "University admission or enrolment information",
            "Other documents specified by the regional authority"
        ],

        process:
            "Applicants select the regional scholarship authority linked to their university. They submit an online application within the regional call deadline and upload the required economic documents. The authority checks income, assets and academic progress before publishing rankings.",

        limitations:
            "DSU is not a single national fixed-amount scholarship. Each region publishes its own call and benefits. Accommodation is subject to availability, and students must satisfy academic progress requirements to maintain benefits.",

        deadline:
            "Regional calls are usually published annually. Application dates differ between regions and universities.",

        official:
            "https://www.universitaly.it/en/borse-studio"
    },

    {
        name: "KNB Scholarship",
        country: "Indonesia",
        level: "Undergraduate",
        description:
            "The Kemitraan Negara Berkembang (KNB) Scholarship is an Indonesian government programme for eligible international students from developing countries.",

        funding:
            "The published programme benefits include tuition fees, monthly living expenses, an arrival allowance, book and research allowance, publication assistance, health insurance and arrival and return transportation, subject to the scholarship rules.",

        eligibility:
            "Applicants must belong to an eligible country and meet the academic, age, health and programme requirements in the current KNB guidelines. Undergraduate applicants must satisfy the required secondary-school qualification and other conditions.",

        documents: [
            "Passport",
            "High-school certificate and transcripts",
            "Recommendation letter",
            "Medical report",
            "English proficiency certificate, if required",
            "Motivation or study statement",
            "Other documents listed in the current KNB guidelines"
        ],

        process:
            "Applicants follow the official KNB application guide, prepare the required documents and apply through the designated online process. Universities review applications and the scholarship authority makes the final selection.",

        limitations:
            "KNB undergraduate awardees may need to complete Indonesian-language preparation (BIPA) for up to one year. Regular academic classes are generally conducted in Bahasa Indonesia. Dormitory availability depends on the university.",

        deadline:
            "The application period is announced in the annual KNB guidelines. Check the latest guide before applying.",

        official:
            "https://knb.kemdiktisaintek.go.id/"
    },

    {
        name: "Stipendium Hungaricum",
        country: "Hungary",
        level: "Undergraduate",
        description:
            "A Hungarian government scholarship programme offering degree opportunities to students from partner countries under bilateral education agreements.",

        funding:
            "Tuition-free education, a monthly undergraduate stipend of HUF 43,700, either a university dormitory place or HUF 40,000 per month as an accommodation contribution, and medical insurance under programme rules.",

        eligibility:
            "Applicants must be citizens of an eligible sending partner country and meet the academic and admission requirements of their selected programme. They must also follow the nomination procedure of their country's sending partner.",

        documents: [
            "Valid passport or identity document",
            "High-school certificate",
            "Academic transcripts",
            "Motivation letter",
            "Medical certificate, if required",
            "Language proficiency proof",
            "Other documents requested by the selected university"
        ],

        process:
            "Applicants select eligible programmes in the official Study Finder and submit an online application. They must also follow their sending partner's nomination process. Universities may conduct entrance examinations or interviews.",

        limitations:
            "The monthly stipend and accommodation contribution are intended as support, not a guarantee that all living expenses will be covered. Dormitory places depend on university capacity. Not all programmes are open to every partner country.",

        deadline:
            "The application deadline is announced annually. The 2026–27 application deadline was 15 January 2026; check the next call for the following intake.",

        official:
            "https://stipendiumhungaricum.hu/"
    }
];

const scholarshipList = document.getElementById("scholarshipList");
const searchInput = document.getElementById("searchInput");
const countryFilter = document.getElementById("countryFilter");
const noResults = document.getElementById("noResults");

function displayScholarships(data) {
    scholarshipList.innerHTML = "";

    if (data.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    data.forEach((scholarship, index) => {
        const card = document.createElement("article");
        card.className = "scholarship-card";

        card.innerHTML = `
            <p class="card-country">${scholarship.country}</p>

            <h3>${scholarship.name}</h3>

            <p class="card-description">
                ${scholarship.description}
            </p>

            <p class="funding-label">Funding and benefits</p>

            <p class="funding-text">
                ${scholarship.funding}
            </p>

            <div class="card-bottom">
                <span class="level-tag">
                    ${scholarship.level}
                </span>

                <button class="details-button" type="button">
                    View details +
                </button>
            </div>

            <div class="details">
                <h4>Eligibility</h4>
                <p>${scholarship.eligibility}</p>

                <h4>Required documents</h4>
                <ul>
                    ${scholarship.documents.map(item =>
                        `<li>${item}</li>`
                    ).join("")}
                </ul>

                <h4>Application process</h4>
                <p>${scholarship.process}</p>

                <h4>What may not be covered?</h4>
                <p>${scholarship.limitations}</p>

                <h4>Application deadline</h4>
                <p>${scholarship.deadline}</p>

                <a
                    class="official-link"
                    href="${scholarship.official}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit official website ↗
                </a>
            </div>
        `;

        const button = card.querySelector(".details-button");
        const details = card.querySelector(".details");

        button.addEventListener("click", function () {
            details.classList.toggle("show");

            if (details.classList.contains("show")) {
                button.textContent = "Hide details −";
            } else {
                button.textContent = "View details +";
            }
        });

        scholarshipList.appendChild(card);
    });
}

function filterScholarships() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCountry = countryFilter.value;

    const filteredData = scholarships.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchValue) ||
            item.country.toLowerCase().includes(searchValue) ||
            item.description.toLowerCase().includes(searchValue);

        const matchesCountry =
            selectedCountry === "all" ||
            item.country === selectedCountry;

        return matchesSearch && matchesCountry;
    });

    displayScholarships(filteredData);
}

searchInput.addEventListener("input", filterScholarships);
countryFilter.addEventListener("change", filterScholarships);

document.getElementById("totalScholarships").textContent =
    String(scholarships.length).padStart(2, "0");

displayScholarships(scholarships);
