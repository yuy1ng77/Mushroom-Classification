// 01. Store Data and Charts

let allMushrooms = [];

// Mushroom Characteristics

let shapeDistribution;
let surfaceDistribution;
let colourDistribution;
let bruisesDistribution;
let gillColourDistribution;
let odourDistribution;
let gillAttachmentDistribution;
let gillSpacingDistribution;
let gillSizeDistribution;

// Edibility Classification

let mushroomChart;
let shapeChart;
let colourChart;
let surfaceChart;


// 02. Dataset Category Names

const classNames = {
    e: "Edible",
    p: "Poisonous / Unknown"
};

const shapeNames = {
    b: "Bell",
    c: "Conical",
    x: "Convex",
    f: "Flat",
    k: "Knobbed",
    s: "Sunken"
};

const surfaceNames = {
    f: "Fibrous",
    g: "Grooves",
    y: "Scaly",
    s: "Smooth"
};

const colourNames = {
    n: "Brown",
    g: "Grey",
    e: "Red",
    y: "Yellow",
    w: "White",
    b: "Buff",
    p: "Pink",
    c: "Cinnamon",
    u: "Purple",
    r: "Green"
};

const bruisesNames = {
    t: "With Bruises",
    f: "Without Bruises"
};

const odourNames = {
    a: "Almond",
    l: "Anise",
    c: "Creosote",
    y: "Fishy",
    f: "Foul",
    m: "Musty",
    n: "None",
    p: "Pungent",
    s: "Spicy"
};

const gillAttachmentNames = {
    a: "Attached",
    f: "Free"
};

const gillSpacingNames = {
    c: "Close",
    w: "Crowded"
};

const gillSizeNames = {
    b: "Broad",
    n: "Narrow"
};

const gillColourNames = {
    k: "Black",
    n: "Brown",
    b: "Buff",
    h: "Chocolate",
    g: "Grey",
    r: "Green",
    o: "Orange",
    p: "Pink",
    u: "Purple",
    e: "Red",
    w: "White",
    y: "Yellow"
};


// 03. Chart Colours

const edibleColour = "#78966A";
const poisonousColour = "#C97B63";

const shapeColours = [
    "#B69A76",
    "#C97B63",
    "#526C49",
    "#A4B8A3",
    "#D5C7A8",
    "#8C7965"
];

const surfaceColours = [
    "#C9D7BA",
    "#E0B88B",
    "#9CB58D",
    "#E4E8D8"
];

const capColours = [
    "#8B5E3C",
    "#929292",
    "#B95448",
    "#E2BD55",
    "#EEE9DD",
    "#D2B48C",
    "#D99CAE",
    "#AB7958",
    "#9476AC",
    "#78966A"
];

const gillColours = [
    "#3F403B",
    "#8B5E3C",
    "#D2B48C",
    "#654536",
    "#929292",
    "#78966A",
    "#D99558",
    "#D99CAE",
    "#9476AC",
    "#B95448",
    "#EEE9DD",
    "#E2BD55"
];


// 04. Filter Configuration

// Each filter corresponds to a column in the CSV file.

const filters = [

    {
        id: "classFilter",
        column: 0,
        names: classNames
    },

    {
        id: "shapeFilter",
        column: 1,
        names: shapeNames
    },

    {
        id: "surfaceFilter",
        column: 2,
        names: surfaceNames
    },

    {
        id: "colourFilter",
        column: 3,
        names: colourNames
    },

    {
        id: "bruisesFilter",
        column: 4,
        names: bruisesNames
    },

    {
        id: "odourFilter",
        column: 5,
        names: odourNames
    },

    {
        id: "gillAttachmentFilter",
        column: 6,
        names: gillAttachmentNames
    },

    {
        id: "gillSpacingFilter",
        column: 7,
        names: gillSpacingNames
    },

    {
        id: "gillSizeFilter",
        column: 8,
        names: gillSizeNames
    },

    {
        id: "gillColourFilter",
        column: 9,
        names: gillColourNames
    }

];


// 05. Display Values on Distribution Bar Charts

// Draw the record count beside each bar.
// Small values remain readable without changing their bar lengths.

const valueLabelsPlugin = {

    id: "valueLabels",

    afterDatasetsDraw(chart) {

        if (chart.config.type !== "bar") {
            return;
        }

        const ctx = chart.ctx;

        const horizontal =
            chart.options.indexAxis === "y";

        const card = chart.canvas.closest(".chart-card");

        const dark = card && (

            card.classList.contains("forest-card") ||

            card.classList.contains("earth-card")

        );

        ctx.save();

        ctx.font = "11px Arial";

        ctx.fillStyle = dark
            ? "#F5F2E9"
            : "#52634F";


        chart.data.datasets.forEach((dataset, datasetIndex) => {

            if (!chart.isDatasetVisible(datasetIndex)) {
                return;
            }

            const meta = chart.getDatasetMeta(datasetIndex);

            meta.data.forEach((bar, index) => {

                const value = dataset.data[index];

                if (value === null || value === undefined) {
                    return;
                }

                const label = value.toLocaleString();

                const position = bar.tooltipPosition();

                if (horizontal) {

                    ctx.textAlign = "left";
                    ctx.textBaseline = "middle";

                    ctx.fillText(

                        label,

                        position.x + 6,

                        position.y

                    );

                } else {

                    ctx.textAlign = "center";
                    ctx.textBaseline = "bottom";

                    ctx.fillText(

                        label,

                        position.x,

                        position.y - 6

                    );

                }

            });

        });

        ctx.restore();

    }

};


// 06. Load CSV Data

fetch("mushrooms-selected-columns.csv")

    .then(response => {

        if (!response.ok) {

            throw new Error("CSV file could not be loaded.");

        }

        return response.text();

    })

    .then(data => {

        const rows = data.trim().split(/\r?\n/).slice(1);

        allMushrooms = rows

            .filter(row => row.trim() !== "")

            .map(row => {

                return row.split(",").map(value => {

                    return value.trim().replace(/"/g, "");

                });

            });


        // Populate all ten filters

        filters.forEach(filter => {

            populateFilter(filter.id, filter.names);

        });


        // Create all thirteen charts

        createCharts();

        updateCharts();


        // Update charts when any filter changes

        filters.forEach(filter => {

            document.getElementById(filter.id)

                .addEventListener("change", updateCharts);

        });


        // Reset button

        document.getElementById("resetButton")

            .addEventListener("click", resetFilters);

    })

    .catch(error => {

        console.error(error);

        document.getElementById("sampleCount").textContent =
            "Unavailable";

        document.getElementById("dataMessage").textContent =
            "Unable to load the dataset or charts.";

    });


// 07. Create Dropdown Options

function populateFilter(id, names) {

    const select = document.getElementById(id);

    Object.entries(names).forEach(([code, name]) => {

        const option = document.createElement("option");

        option.value = code;

        option.textContent = name;

        select.appendChild(option);

    });

}


// 08. Count Dataset Records

function countCategories(rows, columnIndex, names) {

    const codes = Object.keys(names);

    return codes.map(code => {

        let count = 0;

        rows.forEach(row => {

            if (row[columnIndex] === code) {

                count++;

            }

        });

        return count;

    });

}


// Count characteristics by edibility classification

function countByClassification(rows, columnIndex, names) {

    const codes = Object.keys(names);

    const edibleCounts = [];

    const poisonousCounts = [];


    codes.forEach(code => {

        let edibleCount = 0;

        let poisonousCount = 0;


        rows.forEach(row => {

            if (row[columnIndex] === code) {

                if (row[0] === "e") {

                    edibleCount++;

                }

                if (row[0] === "p") {

                    poisonousCount++;

                }

            }

        });


        edibleCounts.push(edibleCount);

        poisonousCounts.push(poisonousCount);

    });


    return {

        edible: edibleCounts,

        poisonous: poisonousCounts

    };

}


// 09. Create Pie and Doughnut Charts

function createPieChart(
    id, names, colours, type, dark = false
) {

    const textColour = dark
        ? "#F5F2E9"
        : "#52634F";

    const borderColour = dark
        ? "#3C5140"
        : "#FAF9F3";


    return new Chart(document.getElementById(id), {

        type: type,

        data: {

            labels: Object.values(names),

            datasets: [{

                data: [],

                backgroundColor: colours,

                borderColor: borderColour,

                borderWidth: 2

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: textColour,

                        padding: 16,

                        usePointStyle: true,

                        font: {
                            size: 12
                        }

                    }

                },

                tooltip: {

                    callbacks: {

                        label: function(context) {

                            const values = context.dataset.data;

                            const total = values.reduce(

                                (sum, value) => sum + value,

                                0

                            );


                            // Display percentages to two decimal places

                            const percentage = total > 0

                                ? (
                                    context.raw / total * 100
                                  ).toFixed(2)

                                : "0.00";


                            return context.label + ": " +

                                context.raw.toLocaleString() +

                                " records (" + percentage + "%)";

                        }

                    }

                }

            }

        }

    });

}


// 10. Create Distribution Bar Charts

function createDistributionBar(
    id, names, colours, horizontal, dark
) {

    const textColour = dark
        ? "#EEEBDD"
        : "#52634F";

    const gridColour = dark

        ? "rgba(255, 255, 255, 0.12)"

        : "#E0E4DB";


    const categoryAxis = {

        grid: {
            display: false
        },

        ticks: {

            color: textColour,

            autoSkip: false,

            maxRotation: horizontal ? 0 : 45,

            font: {
                size: 11
            }

        }

    };


    const numberAxis = {

        beginAtZero: true,

        grace: "15%",

        grid: {
            color: gridColour
        },

        ticks: {

            color: textColour,

            precision: 0

        },

        title: {

            display: true,

            text: "Number of records",

            color: textColour

        }

    };


    return new Chart(document.getElementById(id), {

        type: "bar",

        plugins: [valueLabelsPlugin],

        data: {

            labels: Object.values(names),

            datasets: [{

                label: "Number of records",

                data: [],

                backgroundColor: colours,

                borderRadius: 4,

                borderSkipped: false,

                maxBarThickness: 45

            }]

        },

        options: {

            indexAxis: horizontal ? "y" : "x",

            responsive: true,

            maintainAspectRatio: false,

            layout: {

                padding: {

                    top: 20,

                    right: horizontal ? 45 : 10,

                    left: 5,

                    bottom: 5

                }

            },

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                x: horizontal
                    ? numberAxis
                    : categoryAxis,

                y: horizontal
                    ? categoryAxis
                    : numberAxis

            }

        }

    });

}


// 11. Create Grouped Classification Charts

function createClassificationBar(id, names, dark) {

    const textColour = dark
        ? "#EEEBDD"
        : "#52634F";

    const gridColour = dark

        ? "rgba(255, 255, 255, 0.12)"

        : "#E0E4DB";


    return new Chart(document.getElementById(id), {

        type: "bar",

        data: {

            labels: Object.values(names),

            datasets: [

                {

                    label: "Edible",

                    data: [],

                    backgroundColor: dark
                        ? "#B4C9A0"
                        : edibleColour,

                    borderRadius: 4,

                    maxBarThickness: 38

                },

                {

                    label: "Poisonous / Unknown",

                    data: [],

                    backgroundColor: poisonousColour,

                    borderRadius: 4,

                    maxBarThickness: 38

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: textColour,

                        usePointStyle: true,

                        padding: 16,

                        font: {
                            size: 11
                        }

                    }

                },

                tooltip: {

                    mode: "index",

                    intersect: false,

                    callbacks: {

                        label: function(context) {

                            return context.dataset.label +

                                ": " +

                                context.raw.toLocaleString() +

                                " records";

                        }

                    }

                }

            },

            scales: {

                x: {

                    grid: {
                        display: false
                    },

                    ticks: {

                        color: textColour,

                        autoSkip: false,

                        maxRotation: 45

                    }

                },

                y: {

                    beginAtZero: true,

                    grid: {
                        color: gridColour
                    },

                    ticks: {

                        color: textColour,

                        precision: 0

                    },

                    title: {

                        display: true,

                        text: "Number of records",

                        color: textColour

                    }

                }

            }

        }

    });

}


// 12. Initialise All Thirteen Charts

function createCharts() {


    // SECTION 01: Mushroom Characteristics


    // Chart 01: Cap Shape

    shapeDistribution = createPieChart(

        "shapeDistribution",

        shapeNames,

        shapeColours,

        "doughnut"

    );


    // Chart 02: Cap Surface

    surfaceDistribution = createDistributionBar(

        "surfaceDistribution",

        surfaceNames,

        surfaceColours,

        true,

        true

    );


    // Chart 03: Cap Colour

    colourDistribution = createDistributionBar(

        "colourDistribution",

        colourNames,

        capColours,

        false,

        false

    );


    // Chart 04: Bruises

    bruisesDistribution = createPieChart(

        "bruisesDistribution",

        bruisesNames,

        ["#B5C7A6", "#607D56"],

        "pie"

    );


    // Chart 05: Gill Colour

    gillColourDistribution = createDistributionBar(

        "gillColourDistribution",

        gillColourNames,

        gillColours,

        true,

        false

    );


    // Chart 06: Odour

    odourDistribution = createDistributionBar(

        "odourDistribution",

        odourNames,

        "#B5C7A6",

        false,

        true

    );


    // Chart 07: Gill Attachment

    gillAttachmentDistribution = createPieChart(

        "gillAttachmentDistribution",

        gillAttachmentNames,

        ["#B69A76", "#78966A"],

        "pie"

    );


    // Chart 08: Gill Spacing

    gillSpacingDistribution = createPieChart(

        "gillSpacingDistribution",

        gillSpacingNames,

        ["#B5C7A6", "#C7AF8D"],

        "doughnut",

        true

    );


    // Chart 09: Gill Size

    gillSizeDistribution = createDistributionBar(

        "gillSizeDistribution",

        gillSizeNames,

        ["#526C49", "#B69A76"],

        true,

        false

    );


    // SECTION 02: Edibility Classification


    // Chart 10: Edibility Distribution

    mushroomChart = createPieChart(

        "mushroomChart",

        classNames,

        [edibleColour, poisonousColour],

        "pie"

    );


    // Chart 11: Cap Shape and Edibility

    shapeChart = createClassificationBar(

        "shapeChart",

        shapeNames,

        false

    );


    // Chart 12: Cap Colour and Edibility

    colourChart = createClassificationBar(

        "colourChart",

        colourNames,

        false

    );


    // Chart 13: Cap Surface and Edibility

    surfaceChart = createClassificationBar(

        "surfaceChart",

        surfaceNames,

        true

    );

}


// 13. Filter Data and Update Charts

function updateCharts() {


    // Read the selected value of each filter

    const selectedFilters = filters.map(filter => {

        return {

            column: filter.column,

            value: document.getElementById(filter.id).value

        };

    });


    // Keep records that match all selected filters

    const filteredMushrooms = allMushrooms.filter(row => {

        return selectedFilters.every(filter => {

            return filter.value === "all" ||

                row[filter.column] === filter.value;

        });

    });


    // Update matching sample count

    document.getElementById("sampleCount").textContent =

        filteredMushrooms.length.toLocaleString() +

        " / " +

        allMushrooms.length.toLocaleString();


    // Display a message when no records match

    document.getElementById("dataMessage").textContent =

        filteredMushrooms.length === 0

            ? "No matching records in this dataset."

            : "";


    // Update SECTION 01


    // Chart 01: Cap Shape

    updateDistributionChart(

        shapeDistribution,

        filteredMushrooms,

        1,

        shapeNames

    );


    // Chart 02: Cap Surface

    updateDistributionChart(

        surfaceDistribution,

        filteredMushrooms,

        2,

        surfaceNames

    );


    // Chart 03: Cap Colour

    updateDistributionChart(

        colourDistribution,

        filteredMushrooms,

        3,

        colourNames

    );


    // Chart 04: Bruises

    updateDistributionChart(

        bruisesDistribution,

        filteredMushrooms,

        4,

        bruisesNames

    );


    // Chart 05: Gill Colour

    updateDistributionChart(

        gillColourDistribution,

        filteredMushrooms,

        9,

        gillColourNames

    );


    // Chart 06: Odour

    updateDistributionChart(

        odourDistribution,

        filteredMushrooms,

        5,

        odourNames

    );


    // Chart 07: Gill Attachment

    updateDistributionChart(

        gillAttachmentDistribution,

        filteredMushrooms,

        6,

        gillAttachmentNames

    );


    // Chart 08: Gill Spacing

    updateDistributionChart(

        gillSpacingDistribution,

        filteredMushrooms,

        7,

        gillSpacingNames

    );


    // Chart 09: Gill Size

    updateDistributionChart(

        gillSizeDistribution,

        filteredMushrooms,

        8,

        gillSizeNames

    );


    // Update SECTION 02


    // Chart 10: Edibility Distribution

    updateDistributionChart(

        mushroomChart,

        filteredMushrooms,

        0,

        classNames

    );


    // Chart 11: Cap Shape and Edibility

    updateClassificationChart(

        shapeChart,

        filteredMushrooms,

        1,

        shapeNames

    );


    // Chart 12: Cap Colour and Edibility

    updateClassificationChart(

        colourChart,

        filteredMushrooms,

        3,

        colourNames

    );


    // Chart 13: Cap Surface and Edibility

    updateClassificationChart(

        surfaceChart,

        filteredMushrooms,

        2,

        surfaceNames

    );

}


// 14. Update Chart Data

function updateDistributionChart(
    chart, rows, columnIndex, names
) {

    chart.data.datasets[0].data = countCategories(

        rows,

        columnIndex,

        names

    );

    chart.update();

}


function updateClassificationChart(
    chart, rows, columnIndex, names
) {

    const counts = countByClassification(

        rows,

        columnIndex,

        names

    );

    chart.data.datasets[0].data = counts.edible;

    chart.data.datasets[1].data = counts.poisonous;

    chart.update();

}


// 15. Reset All Filters

function resetFilters() {

    filters.forEach(filter => {

        document.getElementById(filter.id).value = "all";

    });

    updateCharts();

}
