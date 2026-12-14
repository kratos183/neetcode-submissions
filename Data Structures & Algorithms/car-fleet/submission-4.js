class Solution {
    carFleet(target, position, speed) {
        const cars = position.map((p, i) => [p, (target - p) / speed[i]]);
        cars.sort((a, b) => b[0] - a[0]);
        let fleets = 0, slowest = 0;
        for (const [, time] of cars) {
            if (time > slowest) { fleets++; slowest = time; }
        }
        return fleets;
    }
}