function CheckEvenOdd(no)
{
    if((no % 2) == 0)
    {
        console.log("Number is Even")
    }
    else
    {
        console.log("Number is odd")
    }
}

function main()
{
    let iValue = 10;

    CheckEvenOdd(iValue);
}

main();
