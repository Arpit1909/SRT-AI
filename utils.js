/** Parse protobuf Duration ({seconds, nanos}) → float seconds */
export function parseDuration(d) {
    if (!d) return 0;
    const sec = parseInt(d.seconds || '0', 10);
    const nano = parseInt(d.nanos || '0', 10);
    return sec + nano / 1e9;
}
