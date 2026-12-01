function solution(absolutes, signs) {
    var answer = 123456789;
    
    for(var i = 0; i< signs.length; i++){
    if(signs[i] == true) answer += absolutes[i];
        
    if(signs[i] == false) answer -= absolutes[i];
    }
    answer -= 123456789;
    return answer;
}