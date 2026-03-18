const getItemsFromLocalStorage = ()=>{
    const getItems = localStorage.getItem('apps')
    if(getItems){
        const parseItem = JSON.parse(getItems)
        return parseItem
    }
    else{
        return []
    }
}


const setItemsFromLocalStorage = (id) =>{
    const callGetItems = getItemsFromLocalStorage()
    if(callGetItems.includes(id)){
        alert('Already Install')
    }
    else{
        callGetItems.push(id)
        const data = JSON.stringify(callGetItems)
        localStorage.setItem( 'apps' ,data)
    }
}

export {setItemsFromLocalStorage, getItemsFromLocalStorage}