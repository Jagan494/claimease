import {workerData, parentPort} from "worker_threads"

let result = 0
for (let index = 0; index < 20000000000000/workerData.thread_count; index++) {
    result++
}

parentPort.postMessage(result)