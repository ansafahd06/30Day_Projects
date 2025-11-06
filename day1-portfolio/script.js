const toggleBtn = document.getElementById('darktoggle');
toggleBtn.addEventListener('click', () => {
    const darkMode =document.body.classList.toggle('dark');
    if(darkMode){
        document.body.classList.remove('bg-white','text-gray-900')
        document.body.classList.add("bg-gray-700","text-white")
        toggleBtn.textContent = 'sun';
    }else{
        document.body.classList.remove("bg-gray-700","text-white")
        document.body.classList.add('bg-white','text-gray-900')
        toggleBtn.textContent = 'moon';
    }
});