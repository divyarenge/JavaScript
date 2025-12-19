function CountDigit(no)
{
    let iCount = 0;
    let iDigit = 0;

    while (no != 0)
    {
        iDigit = no % 10;
        iCount ++;
        no = no / 10;
    }
    
    return iCount;
}

function main()
{
    let iValue = 721;

    console.log(iValue);
    console.log(typeof(iValue))
    console.log(iValue % 10);
    console.log(Math.floor(iValue / 10));
}

main();
