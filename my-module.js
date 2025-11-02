/**
 
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges=(ranges,thresold)=>{
    if(!ranges || ranges.length===0) return [];

    ranges.sort((a,b)=>a[0]-b[0]);
    const merged=[];
    let current=ranges[0];
    for(let i=1;i<ranges.length;i++)
    {
        const next=ranges[i];
        const [currentStart,currentEnd]=current;
        const [nextStart,nextEnd]=next;

        if(nextStart<=currentEnd+thresold){
            current=[currentStart,Math.max(currentEnd,nextEnd)];

        }
        else{
            merged.push(current);
            current=next;
        }
    }
    merged.push(current);
    return merged; 
};
module.exports={
 mergeTimeRanges
}