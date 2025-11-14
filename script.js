const canvas = document.getElementById("sortingCanvas");
const ctx = canvas.getContext("2d");

// Make canvas responsive
canvas.width = window.innerWidth * 0.9;
canvas.height = 400;

let array = [];
let sortingSpeed = 100;
let isSorting = false;

// Generate a random array
function generateArray() {
    if (isSorting) return;
    array = [];
    const numBars = 20;
    for (let i = 0; i < numBars; i++) {
        array.push(Math.floor(Math.random() * (canvas.height - 50)) + 10);
    }
    updateStatus("Array generated!");
    drawArray();
}

// Draw the array as bars with numbers
function drawArray(highlightIndices = [], sortedIndices = []) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barWidth = canvas.width / array.length;

    for (let i = 0; i < array.length; i++) {
        const x = i * barWidth;
        const y = canvas.height - array[i];

        // Set bar color
        if (sortedIndices.includes(i)) {
            ctx.fillStyle = "#2ECC71"; // Bright Green for sorted bars
        } else if (highlightIndices.includes(i)) {
            ctx.fillStyle = "#E74C3C"; // Bright Red for compared bars
        } else {
            ctx.fillStyle = "#3498DB"; // Vibrant Blue for default bars
        }

        // Draw bar
        ctx.fillRect(x, y, barWidth - 2, array[i]);

        // Draw value on top of the bar
        ctx.fillStyle = "black";
        ctx.font = '${Math.min(barWidth / 2, 16)}px Arial';
        ctx.textAlign = "center";
        ctx.fillText(array[i], x + barWidth / 2, y - 5);
    }
}

// Pause execution
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Bubble Sort
async function bubbleSort() {
    isSorting = true;
    updateStatus("Sorting using Bubble Sort...");
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            drawArray([j, j + 1]);
            await sleep(sortingSpeed);

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
            }
        }
    }
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Insertion Sort
async function insertionSort() {
    isSorting = true;
    updateStatus("Sorting using Insertion Sort...");
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            drawArray([j, j + 1]);
            await sleep(sortingSpeed);
            j--;
        }
        array[j + 1] = key;
    }
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Selection Sort
async function selectionSort() {
    isSorting = true;
    updateStatus("Sorting using Selection Sort...");
    for (let i = 0; i < array.length; i++) {
        let minIndex = i;
        for (let j = i + 1; j < array.length; j++) {
            drawArray([i, j]);
            await sleep(sortingSpeed);
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }
        [array[i], array[minIndex]] = [array[minIndex], array[i]];
    }
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Quick Sort
async function quickSortHelper(low, high) {
    if (low < high) {
        const pivotIndex = await partition(low, high);
        await quickSortHelper(low, pivotIndex - 1);
        await quickSortHelper(pivotIndex + 1, high);
    }
}

async function partition(low, high) {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        drawArray([j, high]);
        await sleep(sortingSpeed);

        if (array[j] < pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    return i + 1;
}

async function quickSort() {
    isSorting = true;
    updateStatus("Sorting using Quick Sort...");
    await quickSortHelper(0, array.length - 1);
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Merge Sort
async function mergeSortHelper(start, end) {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);
    await mergeSortHelper(start, mid);
    await mergeSortHelper(mid + 1, end);
    await merge(start, mid, end);
}

async function merge(start, mid, end) {
    const left = array.slice(start, mid + 1);
    const right = array.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
        drawArray([k]);
        await sleep(sortingSpeed);

        if (left[i] <= right[j]) {
            array[k++] = left[i++];
        } else {
            array[k++] = right[j++];
        }
    }

    while (i < left.length) {
        drawArray([k]);
        await sleep(sortingSpeed);
        array[k++] = left[i++];
    }

    while (j < right.length) {
        drawArray([k]);
        await sleep(sortingSpeed);
        array[k++] = right[j++];
    }
}

async function mergeSort() {
    isSorting = true;
    updateStatus("Sorting using Merge Sort...");
    await mergeSortHelper(0, array.length - 1);
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Heap Sort
async function heapSort() {
    isSorting = true;
    updateStatus("Sorting using Heap Sort...");

    const heapify = async (n, i) => {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < n && array[left] > array[largest]) largest = left;
        if (right < n && array[right] > array[largest]) largest = right;

        if (largest !== i) {
            [array[i], array[largest]] = [array[largest], array[i]];
            drawArray([i, largest]);
            await sleep(sortingSpeed);
            await heapify(n, largest);
        }
    };

    for (let i = Math.floor(array.length / 2) - 1; i >= 0; i--) {
        await heapify(array.length, i);
    }

    for (let i = array.length - 1; i > 0; i--) {
        [array[0], array[i]] = [array[i], array[0]];
        drawArray([0, i]);
        await sleep(sortingSpeed);
        await heapify(i, 0);
    }
    drawArray([], array.map((_, i) => i));
    updateStatus("Sorting completed!");
    isSorting = false;
}

// Update status text
function updateStatus(message) {
    document.getElementById("status").textContent = message;
}

// Reset array
function resetArray() {
    if (isSorting) return;
    generateArray();
    updateStatus("Array reset!");
}

// Sort based on selected algorithm
async function sortArray() {
    if (isSorting) return;
    const algorithm = document.getElementById("algorithmSelector").value;
    sortingSpeed = document.getElementById("speedControl").value;

    if (algorithm === "bubbleSort") await bubbleSort();
    else if (algorithm === "insertionSort") await insertionSort();
    else if (algorithm === "selectionSort") await selectionSort();
    else if (algorithm === "quickSort") await quickSort();
    else if (algorithm === "mergeSort") await mergeSort();
    else if (algorithm === "heapSort") await heapSort();
}

// Initialize array on page load
generateArray();