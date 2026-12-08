function checkIfLinkIsMixOrVideo(str){
            if(str.match(/\/watch.*/)){
                link = new Map()
            const listStart = str.indexOf("&list=");
            const radioStart = str.indexOf("&start_radio=1");
             const part1 = str.slice(0, listStart);
                link.set("VideoLink",part1)
            const part2 = str.slice(listStart, radioStart);
                link.set("RadioLink",part2+"&start_radio=1")
                if(radioStart+"&start_radio=1".length!=str.length){
                    const part3 = str.slice(radioStart); 
                    link.set("NotAnActuallMixString",part3)
                }
                if(link.has("NotAnActuallMixString")){
                    
                    console.log(link.get("VideoLink"))
                    str.href = link.get("VideoLink")
                }
                else
                {
                    console.log(link.get("VideoLink")+link.get("RadioLink"));
                    str.href(link.get("VideoLink")+link.get("RadioLink"))
                }
        }
            }
            
document.querySelectorAll(a[href]).forEach(checkIfLinkIsMixOrVideo)