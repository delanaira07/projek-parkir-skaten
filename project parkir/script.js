const totalSpots = 20; // Jumlah tempat parkir
const parkingSpotsContainer = document.getElementById('parking-spots');

function initParkingSpots() {
    for (let i = 0; i < totalSpots; i++) {
        const spot = document.createElement('div');
        spot.className = 'spot';
        spot.id = `spot-${i}`;
        spot.innerText = i + 1;
        spot.addEventListener('click', () => toggleSpot(spot));
        parkingSpotsContainer.appendChild(spot);
    }
}

function toggleSpot(spot) {
    if (spot.classList.contains('occupied')) {
        spot.classList.remove('occupied');
        spot.innerText = spot.id.split('-')[1] * 1 + 1;
    } else {
        spot.classList.add('occupied');
        spot.innerText = 'X'; // Menunjukkan bahwa spot terisi
    }
}

function parkCar() {
    const availableSpot = Array.from(document.querySelectorAll('.spot')).find(spot => !spot.classList.contains('occupied'));
    if (availableSpot) {
        availableSpot.classList.add('occupied');
        availableSpot.innerText = 'X';
    } else {
        alert('Tidak ada tempat parkir tersedia!');
    }
}

function removeCar() {
    const occupiedSpot = Array.from(document.querySelectorAll('.spot')).find(spot => spot.classList.contains('occupied'));
    if (occupiedSpot) {
        occupiedSpot.classList.remove('occupied');
        occupiedSpot.innerText = occupiedSpot.id.split('-')[1] * 1 + 1;
    } else {
        alert('Tidak ada motor yang diparkir!');
    }
}

// Inisialisasi tempat parkir saat halaman dimuat
initParkingSpots();
