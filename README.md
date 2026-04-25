# AI Problem Solving Lab

This project implements two classic AI problem-solving techniques: **Constraint Satisfaction Problems (CSP)** for Sudoku and the **Travelling Salesman Problem (TSP)** for route planning.

## 1. Sudoku Solver (CSP)
Sudoku is modeled as a Constraint Satisfaction Problem.
- **Variables**: The 81 cells in the 9×9 grid.
- **Domain**: Integers {1, 2, 3, 4, 5, 6, 7, 8, 9}.
- **Constraints**: 
  - Each row must contain unique digits.
  - Each column must contain unique digits.
  - Each 3×3 subgrid must contain unique digits.

### Algorithm Used
The solver uses **Backtracking Search** with **Forward Checking**. 
- It attempts to assign values to empty cells systematically.
- If a constraint is violated, it backtracks to the previous cell and tries a different value.
- Provides an interactive mode for users to solve manually and a "Zap" mode for AI-powered solving.

## 2. Tourist Travel Planner (TSP)
The problem involves finding the shortest possible route that visits several cities and returns to the starting location.

### Algorithm Used
The solver implements the **Held-Karp algorithm**, which is a **Dynamic Programming** approach.
- It breaks the problem into sub-problems: finding the shortest path through a subset of cities.
- **Time Complexity**: O(n² 2ⁿ), which is significantly better than the brute-force O(n!) approach.
- Ideal for small to medium sets of destinations (up to 15-20 cities).

## Execution Steps
1. **Sudoku**:
   - Choose a puzzle using "New Puzzle".
   - Click cells to enter your numbers.
   - Click "Check Solution" to evaluate your progress.
   - Click "Auto Solve" to see the AI solve it instantly.
2. **Travel Planner**:
   - Add city names in the Destinations panel.
   - Enter the distances between each city in the matrix.
   - Click "Compute Optimal Path" to see the shortest route and total distance.

---
Developed as part of the AI Problem Solving Assignment.
**GitHub**: [AI_ProblemSolving_Lab](https://github.com/tt1204256/AI_ProblemSolving_Lab)
