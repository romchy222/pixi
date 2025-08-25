/**
 * MathUtils class containing utility functions for mathematical operations
 * Provides common math operations used in game development
 */

export class MathUtils {
    /**
     * Linear interpolation between two values
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor (0-1)
     * @returns {number} Interpolated value
     */
    static lerp(a, b, t) {
        return a + (b - a) * t;
    }

    /**
     * Clamp a value between min and max
     * @param {number} value - Value to clamp
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Clamped value
     */
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    /**
     * Map a value from one range to another
     * @param {number} value - Input value
     * @param {number} fromMin - Input range minimum
     * @param {number} fromMax - Input range maximum
     * @param {number} toMin - Output range minimum
     * @param {number} toMax - Output range maximum
     * @returns {number} Mapped value
     */
    static map(value, fromMin, fromMax, toMin, toMax) {
        return toMin + (toMax - toMin) * ((value - fromMin) / (fromMax - fromMin));
    }

    /**
     * Convert degrees to radians
     * @param {number} degrees - Angle in degrees
     * @returns {number} Angle in radians
     */
    static degToRad(degrees) {
        return degrees * (Math.PI / 180);
    }

    /**
     * Convert radians to degrees
     * @param {number} radians - Angle in radians
     * @returns {number} Angle in degrees
     */
    static radToDeg(radians) {
        return radians * (180 / Math.PI);
    }

    /**
     * Calculate distance between two points
     * @param {number} x1 - First point X
     * @param {number} y1 - First point Y
     * @param {number} x2 - Second point X
     * @param {number} y2 - Second point Y
     * @returns {number} Distance between points
     */
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Calculate squared distance between two points (faster than distance)
     * @param {number} x1 - First point X
     * @param {number} y1 - First point Y
     * @param {number} x2 - Second point X
     * @param {number} y2 - Second point Y
     * @returns {number} Squared distance between points
     */
    static distanceSquared(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return dx * dx + dy * dy;
    }

    /**
     * Calculate angle between two points
     * @param {number} x1 - First point X
     * @param {number} y1 - First point Y
     * @param {number} x2 - Second point X
     * @param {number} y2 - Second point Y
     * @returns {number} Angle in radians
     */
    static angleBetween(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    }

    /**
     * Normalize an angle to be between -π and π
     * @param {number} angle - Angle in radians
     * @returns {number} Normalized angle
     */
    static normalizeAngle(angle) {
        while (angle > Math.PI) angle -= 2 * Math.PI;
        while (angle < -Math.PI) angle += 2 * Math.PI;
        return angle;
    }

    /**
     * Check if a point is inside a rectangle
     * @param {number} px - Point X
     * @param {number} py - Point Y
     * @param {number} rx - Rectangle X
     * @param {number} ry - Rectangle Y
     * @param {number} rw - Rectangle width
     * @param {number} rh - Rectangle height
     * @returns {boolean} True if point is inside rectangle
     */
    static pointInRect(px, py, rx, ry, rw, rh) {
        return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
    }

    /**
     * Check if a point is inside a circle
     * @param {number} px - Point X
     * @param {number} py - Point Y
     * @param {number} cx - Circle center X
     * @param {number} cy - Circle center Y
     * @param {number} radius - Circle radius
     * @returns {boolean} True if point is inside circle
     */
    static pointInCircle(px, py, cx, cy, radius) {
        return this.distanceSquared(px, py, cx, cy) <= radius * radius;
    }

    /**
     * Check if two rectangles intersect
     * @param {number} r1x - Rectangle 1 X
     * @param {number} r1y - Rectangle 1 Y
     * @param {number} r1w - Rectangle 1 width
     * @param {number} r1h - Rectangle 1 height
     * @param {number} r2x - Rectangle 2 X
     * @param {number} r2y - Rectangle 2 Y
     * @param {number} r2w - Rectangle 2 width
     * @param {number} r2h - Rectangle 2 height
     * @returns {boolean} True if rectangles intersect
     */
    static rectIntersect(r1x, r1y, r1w, r1h, r2x, r2y, r2w, r2h) {
        return !(r1x + r1w < r2x || r2x + r2w < r1x || r1y + r1h < r2y || r2y + r2h < r1y);
    }

    /**
     * Check if two circles intersect
     * @param {number} c1x - Circle 1 center X
     * @param {number} c1y - Circle 1 center Y
     * @param {number} r1 - Circle 1 radius
     * @param {number} c2x - Circle 2 center X
     * @param {number} c2y - Circle 2 center Y
     * @param {number} r2 - Circle 2 radius
     * @returns {boolean} True if circles intersect
     */
    static circleIntersect(c1x, c1y, r1, c2x, c2y, r2) {
        const distance = this.distance(c1x, c1y, c2x, c2y);
        return distance <= (r1 + r2);
    }

    /**
     * Generate a random number between min and max
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Random number
     */
    static random(min, max) {
        return Math.random() * (max - min) + min;
    }

    /**
     * Generate a random integer between min and max (inclusive)
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Random integer
     */
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Choose a random element from an array
     * @param {Array} array - Array to choose from
     * @returns {*} Random element
     */
    static randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    /**
     * Smoothstep interpolation function
     * @param {number} edge0 - Lower edge
     * @param {number} edge1 - Upper edge
     * @param {number} x - Input value
     * @returns {number} Smoothstep result
     */
    static smoothstep(edge0, edge1, x) {
        const t = this.clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
        return t * t * (3.0 - 2.0 * t);
    }

    /**
     * Calculate the shortest angle difference between two angles
     * @param {number} angle1 - First angle in radians
     * @param {number} angle2 - Second angle in radians
     * @returns {number} Shortest angle difference
     */
    static angleDifference(angle1, angle2) {
        let diff = angle2 - angle1;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        return diff;
    }

    /**
     * Interpolate between two angles
     * @param {number} angle1 - Start angle in radians
     * @param {number} angle2 - End angle in radians
     * @param {number} t - Interpolation factor (0-1)
     * @returns {number} Interpolated angle
     */
    static lerpAngle(angle1, angle2, t) {
        const diff = this.angleDifference(angle1, angle2);
        return angle1 + diff * t;
    }

    /**
     * Snap a value to a grid
     * @param {number} value - Value to snap
     * @param {number} gridSize - Grid size
     * @returns {number} Snapped value
     */
    static snapToGrid(value, gridSize) {
        return Math.round(value / gridSize) * gridSize;
    }

    /**
     * Calculate 2D vector magnitude
     * @param {number} x - X component
     * @param {number} y - Y component
     * @returns {number} Vector magnitude
     */
    static vectorMagnitude(x, y) {
        return Math.sqrt(x * x + y * y);
    }

    /**
     * Normalize a 2D vector
     * @param {number} x - X component
     * @param {number} y - Y component
     * @returns {Object} Normalized vector {x, y}
     */
    static vectorNormalize(x, y) {
        const magnitude = this.vectorMagnitude(x, y);
        if (magnitude === 0) {
            return { x: 0, y: 0 };
        }
        return { x: x / magnitude, y: y / magnitude };
    }

    /**
     * Calculate dot product of two 2D vectors
     * @param {number} x1 - First vector X
     * @param {number} y1 - First vector Y
     * @param {number} x2 - Second vector X
     * @param {number} y2 - Second vector Y
     * @returns {number} Dot product
     */
    static vectorDot(x1, y1, x2, y2) {
        return x1 * x2 + y1 * y2;
    }

    /**
     * Calculate cross product of two 2D vectors
     * @param {number} x1 - First vector X
     * @param {number} y1 - First vector Y
     * @param {number} x2 - Second vector X
     * @param {number} y2 - Second vector Y
     * @returns {number} Cross product
     */
    static vectorCross(x1, y1, x2, y2) {
        return x1 * y2 - y1 * x2;
    }

    /**
     * Check if a number is approximately equal to another (within epsilon)
     * @param {number} a - First number
     * @param {number} b - Second number
     * @param {number} epsilon - Tolerance (default: 0.0001)
     * @returns {boolean} True if approximately equal
     */
    static approximately(a, b, epsilon = 0.0001) {
        return Math.abs(a - b) < epsilon;
    }

    /**
     * Round a number to specified decimal places
     * @param {number} value - Value to round
     * @param {number} decimals - Number of decimal places
     * @returns {number} Rounded value
     */
    static roundTo(value, decimals) {
        const factor = Math.pow(10, decimals);
        return Math.round(value * factor) / factor;
    }
}
