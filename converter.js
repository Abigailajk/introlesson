
function show(params) {
    const conversionType = document.getElementById("conversion").value ;
    const inputValue =document.getElementById("inputvalue").value;
    let result = 0;
    switch(conversionType){
        case "ftToMeters":
            result = inputValue*0.3048 + 'm';
            break;
         case "metersToFt":
            result = inputValue/0.3048 + 'ft';
            break; 
         case "inToMm":
            result = inputValue*25.4 + 'mm ';
            break;    
          case "MmToIn":
            result = inputValue/25.4 + 'in ';
            break;  
             case "milToMm":
            result = inputValue*0.0254 + 'mm ';
            break;  
             case "mmToMil":
            result = inputValue/0.0254 + 'mil ';
            break;  
             case "yardToMeters":
            result = inputValue*0.9144 + 'm';
            break;  
             case "metersToYard":
            result = inputValue/0.9144 + 'yd';
            break;  
             case "kmToMil":
            result = inputValue*0.621388 + 'mil';
            break;  
             case "milToKm":
            result = inputValue/0.621388 + 'km';
            break;  
             case "ft_sqToMetre_Sq":
            result = inputValue*0.092903 + 'mm sq ';
            break;  
             case "meters_sqToFt_sq":
            result = inputValue/0.092903 + 'ft sq';
            break;  
             case "in_sqToMm_sq":
            result = inputValue*645.16 + ' mm sq';
             case "mm_sqToIn_sq":
            result = inputValue/645.16 + 'in sq ';
            break;  
             case "acreToMeter_sq":
            result = inputValue*4047 + 'm sq ';
            break;  
             case "meter_sqToAcre":
            result = inputValue/4047 + 'ac';
            break;  
    }
    document.getElementById("result").innerHTML=`Result: ${result}`;
}