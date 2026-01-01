right_button=document.getElementById('omikuji-btn-right');
left_button=document.getElementById('omikuji-btn-left');
result_text=document.getElementById('omikuji-result-text');
close_button=document.getElementById('close_button');
results=["大吉","中吉","小吉","吉","末吉","凶","大凶"]

function getRandomInt() {
    math_result=Math.random()*1000;
    if (981<=math_result && math_result<=990){
        return 0;
    }    
    if (991<=math_result && math_result<=1000){
        return 6;
    }
    if (841<=math_result && math_result<=980){
        return 1;
    }
    if (701<=math_result && math_result<=840){
        return 5;
    }
    if (526<=math_result && math_result<=700){
        return 2;
    }
    if (351<=math_result && math_result<=525){
        return 4;
    }
    if (0<=math_result && math_result<=350){
        return 3;
    }
}

function draw_result(){
    index=getRandomInt();
    // 先にテキストを設定し、その後ボタンを結果ボックス内へ移動
    result_text.innerText = results[index];
    if (!close_button.parentNode || close_button.parentNode !== result_text) {
        result_text.appendChild(close_button);
    }

    // 表示
    result_text.style.display = "block";
    close_button.style.display = "block";
    close_button.addEventListener('click',function(){
        result_text.style.display = "none";
        close_button.style.display = "none";
    });

}
left_button.addEventListener('click',function(){
    console.log("left button clicked");
    draw_result();
});
right_button.addEventListener('click',function(){
    draw_result();
});