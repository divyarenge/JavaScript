function CheckPerfect(no)
{
    let iFact = 0, iSum = 0;
    
    for(iFact = 1; iFact <= no ; iFact++)
    {
        if(iFact % no == 0)
        {
            iSum = iSum + iFact
        }
    }

    if(iSum == no)
    {
        return true;
    }
    else
    {
        return false;
    }

}

function main()
{
    let iValue = 6;
    let bRet = false;

    bRet = CheckPerfect(iValue);

    if(bRet == true)
    {
        console.log(`${iValue} is a perfect number`);
    }
    else
    {
        console.log(`${iValue} is not perfect number`);
    }
}

main();
