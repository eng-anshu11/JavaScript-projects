const clock = document.querySelector('#clock')
//  document.getElementById('clock')

setInterval(function () {
    let date = new(Date)
                                        
    clock.innerHTML = date.toLocaleTimeString()
}, 1000)


// 1000  --> per sec set 2000 --> 2 sec 