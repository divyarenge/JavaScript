function DisplayFactors(no)
{
    let iFact = 0;
    
    for(iFact = 1; iFact <= no ; iFact++)
    {
        if(iFact % no == 0)
        {
            console.log(iFact);
            return iFact;
        }
    }

}

function main()
{
    let iValue = 20;
    iRet = 0;

    iRet = DisplayFactors(iValue);

    console.log("Factors are ",iRet);
}

main();
