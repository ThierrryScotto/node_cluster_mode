# Node.js Cluster Experiment

This repository is a focused case study to observe how Node.js cluster mode behaves under realistic client-like load. The goal is to compare a single-process baseline with a clustered setup and use the results to guide real-world decisions about latency, throughput, and CPU usage.

## Run

Install dependencies:

```bash
npm i
```

Run baseline (single process, no cluster):

```bash
npm start
```

Run clustered version:

```bash
npm run cluster
```

The server exposes `http://localhost:3000/` with example routes such as `/lighttask` and `/heavytask`.

## Load test example

```bash
npx autocannon -c 100 -a 10000 http://localhost:3000/lighttask
```