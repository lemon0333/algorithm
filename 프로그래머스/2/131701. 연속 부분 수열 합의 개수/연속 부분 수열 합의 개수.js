function solution(elements) {
    var answer = 0;
    var contain = new Set();
    var n = elements.length;
    for(var i = 0; i < n ; i++){
        // 1나만이면
        var sum = 0;
        for(var j = 0; j< n ; j++){
            sum += elements[(i+j) % n];
            contain.add(sum);
        }
    }
    return contain.size;
    
}