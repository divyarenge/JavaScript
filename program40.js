class Arithmetic
{
    constructor(A, B)
    {
        this.No1 = A;
        this.No2 = B;
    }
    
    Addition()
    {
        return this.No1 + this.No2;
    }

    Substraction()
    {
        return this.No1 - this.No2;
    }
}

function main()
{
    let obj = new Arithmetic(10,11);
    let iRet = 0;

    iRet = obj.Addition();
    console.log("Addition = ",iRet);

    iRet = obj.Substraction();
    console.log("Substraction = ",iRet);
}

main();