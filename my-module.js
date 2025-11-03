/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if(ranges.length === 0){ 
    return [];
  }

  const merge = [];
  let [start, end] = ranges[0]; 

  for (let i = 1; i < ranges.length; i++) {
      const [nextStart, nextEnd] = ranges[i];

      if (nextStart - end <= threshold) {
        
          start = Math.min(start, nextStart);
          end = Math.max(end, nextEnd);
      } else {
    
          merge.push([start, end]);

          start = nextStart;
          end = nextEnd;
      }
  }

  merge.push([start, end]);

  return merge;
};


module.exports = {
  mergeTimeRanges
};



//   [2500, 4000],[3900, 4100], =>> 3900 -4000 = -200 < threshold    = [ min(start,nextstart), max(end,nextend)]
