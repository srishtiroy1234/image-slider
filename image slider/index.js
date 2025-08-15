(function (){
    const pics = ["img 1","img 2","img 3","img 4","img 5"];
    const buttons = document.querySelectorAll(".btn")
    const imgDiv = document.querySelector(".img-container");

    let counter = 0;

    buttons.forEach(function (button){
        button.addEventListener("click", function(e){
            if(button.classList.contains('btn-left')){
                counter--;
                if(counter < 0){
                    counter = pics.length - 1;
                }
                // imgDiv.style.backgroundImage = `url('img/${pics[counter]}.jpg')`
            }

            if(button.classList.contains('btn-right')){
                counter++;
                if(counter > pics.length - 1){
                    counter = 0;
                }
                // imgDiv.style.backgroundImage = `url('img/${pics[counter]}.jpg')`
            }
            imgDiv.style.backgroundImage = `url('img/${pics[counter]}.jpg')`
        });
    });

})();