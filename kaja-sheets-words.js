(function(){"use strict";var X=(typeof window!=="undefined"?window:globalThis).kajaSheetsEngine;if(!X||X.said)return;X.said={};X.shown={};var T=`QUARTILE|the value a quarter, a half or three quarters of the way up
RANK|its place when they are put in order|=RANK(B2,B2:B20)
GEOMEAN|the mean for things that multiply, such as growth
HARMEAN|the mean for speeds and rates
SUMIF|adds up only the rows that pass a test|=SUMIF(A2:A50,"Food",B2:B50)
AVERAGEIF|the mean of only the rows that pass a test|=AVERAGEIF(A2:A50,"Food",B2:B50)
SUMIFS|adds up the rows that pass every test|=SUMIFS(C2:C50,A2:A50,"Food",B2:B50,">100")
COUNTIFS|how many rows pass every test|=COUNTIFS(A2:A50,"Food",B2:B50,">100")
AVERAGEIFS|the mean of the rows that pass every test
MAXIFS|the largest among the rows that pass every test
MINIFS|the smallest among the rows that pass every test
RSQ|how well a straight line fits, from 0 to 1
INTERCEPT|where the best straight line crosses zero
SIN|the sine of an angle
COS|the cosine of an angle
TAN|the tangent of an angle
ATAN|the angle that has this tangent
SINH|the hyperbolic sine
COSH|the hyperbolic cosine
TANH|the hyperbolic tangent
DEGREES|turns radians into degrees
RADIANS|turns degrees into radians
ASIN|the angle that has this sine
ACOS|the angle that has this cosine
ATAN2|the angle of the way to a point
LOG10|the logarithm to base 10
LOG|the logarithm to any base
POWER|one number to the power of another|=POWER(2,10)
QUOTIENT|how many whole times one goes into the other
ROUND|to so many decimal places|=ROUND(B2,2)
ROUNDUP|the same, always away from zero
ROUNDDOWN|the same, always toward zero
EVEN|up to the next even number
ODD|up to the next odd number
FACT|the number times every whole number beneath it
COMBIN|how many ways to choose so many, in any order
PERMUT|how many ways to choose so many, when the order matters
GCD|the largest number that divides them all
LCM|the smallest number they all divide
PI|3.14159265358979
RANDBETWEEN|a chance whole number between two others|=RANDBETWEEN(1,6)
ROMAN|writes a number as a Roman numeral
IF|one answer when the test is true, another when it is not|=IF(B2>100,"Over","Fine")
IFS|the answer beside the first test that is true
SWITCH|looks a value up in a short list written in the formula
IFERROR|something else to show when a formula fails|=IFERROR(A2/B2,"")
IFNA|something else to show when a look-up finds nothing
XOR|true when an odd number of them are
NOT|turns true into false, and false into true
TRUE|the word TRUE, as an answer
FALSE|the word FALSE, as an answer
NA|says there is no answer, on purpose: #N/A
ISBLANK|is the cell empty
ISNUMBER|is it a number
ISTEXT|is it words
ISNONTEXT|is it anything but words
ISLOGICAL|is it TRUE or FALSE
ISERROR|has it gone wrong, in any way
ISERR|has it gone wrong, other than by finding nothing
ISNA|did it find nothing
TYPE|what kind of thing it is, as a number
N|turns TRUE into 1, and words into 0
ISEVEN|is it an even number
ISODD|is it an odd number
ISFORMULA|does the cell hold a formula
FORMULATEXT|shows the formula of a cell as words
CONCATENATE|puts words end to end
CONCAT|puts words end to end, whole ranges too
TEXTJOIN|puts words together with something between them|=TEXTJOIN(", ",TRUE,A2:A9)
LEFT|the first letters of some words|=LEFT(A2,3)
RIGHT|the last letters of some words|=RIGHT(A2,4)
MID|letters out of the middle
UPPER|in capitals
LOWER|in small letters
CLEAN|takes out letters that cannot be printed
REPT|says the same thing so many times|=REPT("*",B2)
SUBSTITUTE|swaps some words for others, wherever they stand|=SUBSTITUTE(A2,"-"," ")
REPLACE|swaps letters by their place, not by what they are
EXACT|are two pieces of writing the same, capitals and all
CHAR|the letter that has this number
CODE|the number of the first letter
T|gives words back, and nothing for a number
NUMBERVALUE|reads a number written the way another country writes it
FIXED|a number as words, with so many decimal places
DOLLAR|a number as words, written as money
TEXTBEFORE|the words before a mark|=TEXTBEFORE(A2,"@")
TEXTAFTER|the words after a mark|=TEXTAFTER(A2,"@")
TEXTSPLIT|breaks words up into cells at a mark|=TEXTSPLIT(A2,",")
VLOOKUP|finds something in the first column of a table, and gives what stands so many columns along|=VLOOKUP(E2,A2:C50,3,FALSE)
HLOOKUP|finds something in the top row of a table, and gives what stands so many rows down
LOOKUP|finds something in a sorted list, or the nearest below it
XMATCH|its place in a list, from either end
XLOOKUP|finds something in one column, and gives what stands beside it in another|=XLOOKUP(E2,A2:A50,C2:C50,"Not found")
INDEX|what stands at a row and a column of a range|=INDEX(C2:C50,MATCH(E2,A2:A50,0))
OFFSET|a range so many rows and columns from another
INDIRECT|the cell whose address is written in words
CHOOSE|the first, second or third of several things, by number
ROW|the number of a row
COLUMN|the number of a column
ROWS|how many rows a range has
COLUMNS|how many columns a range has
ADDRESS|writes the address of a cell in words
HYPERLINK|a link, with the words you give it
SEQUENCE|numbers in order, down and across|=SEQUENCE(12)
SORT|the range, put in order|=SORT(A2:C50,2,-1)
SORTBY|the range, in the order of another
FILTER|only the rows that pass|=FILTER(A2:C50,B2:B50>100,"None")
TAKE|the first rows, or the last with a minus
DROP|all but the first rows, or the last with a minus
VSTACK|puts ranges under one another
HSTACK|puts ranges side by side
FREQUENCY|how many numbers fall between each pair of edges
MMULT|multiplies two matrices
TODAY|the date today, always up to date
NOW|the date and time now, always up to date
DATE|a date out of a year, a month and a day|=DATE(2027,3,14)
TIME|a time out of hours, minutes and seconds
DATEVALUE|reads a date that is written in words
TIMEVALUE|reads a time that is written in words
YEAR|the year of a date
MONTH|the month of a date, 1 to 12
DAY|the day of the month
HOUR|the hour of a time
MINUTE|the minutes of a time
SECOND|the seconds of a time
WEEKDAY|which day of the week, as a number
WEEKNUM|which week of the year
ISOWEEKNUM|which week of the year, as most of Europe counts it
EDATE|the same day, so many months on|=EDATE(A2,1)
DAYS|how many days between two dates|=DAYS(B2,A2)
DATEDIF|whole years, months or days between two dates|=DATEDIF(A2,TODAY(),"y")
YEARFRAC|the part of a year between two dates
NETWORKDAYS|how many working days between two dates
WORKDAY|the date so many working days on
FV|what savings or a loan come to in the end|=FV(4%/12,120,-200)
PV|what a row of payments is worth now
NPER|how many payments it will take
RATE|the interest rate for each payment
NPV|what amounts to come are worth now, at a rate
IRR|the yearly return a row of amounts makes
XNPV|the same, when the amounts come on any dates
XIRR|the yearly return, when the amounts come on any dates
SLN|what a thing loses each year, the same every year
DDB|what a thing loses, most at first
EFFECT|the true yearly rate, when interest is added more often
MAKEARRAY|a table made cell by cell, by a rule of yours
PERCENTOF|what share of the whole a part is
CHOOSECOLS|only the columns you name
CHOOSEROWS|only the rows you name
TOCOL|the whole range in one column
TOROW|the whole range in one row
WRAPROWS|a list folded into rows
WRAPCOLS|a list folded into columns
EXPAND|the range made larger, the rest filled in
RANDARRAY|a table of chance numbers
ARRAYTOTEXT|a range written out as words
VALUETOTEXT|a value written out as words
MINVERSE|the inverse of a matrix
MDETERM|the determinant of a matrix
MUNIT|the matrix that changes nothing, of any size
REGEXTEST|do the words fit a pattern
REGEXEXTRACT|the part of the words that fits a pattern
REGEXREPLACE|swaps the parts that fit a pattern
ENCODEURL|words made safe for a web address
NORM.DIST|the chance of a value on a bell curve
NORM.S.DIST|the same, on the standard bell curve
NORMSDIST|the chance of being below this, on the standard bell curve
NORM.INV|the value on a bell curve that has this chance below it
NORM.S.INV|the same, on the standard bell curve
PHI|the height of the standard bell curve
GAUSS|the chance of being between the middle and this many spreads from it
T.DIST|the chance on Student\u2019s t curve, from the left
T.DIST.RT|the chance on Student\u2019s t curve, from the right
T.DIST.2T|the chance on Student\u2019s t curve, at both ends
TDIST|the chance on Student\u2019s t curve, at one end or both
T.INV|the t that has this chance below it
T.INV.2T|the t that has this chance outside it, at both ends
CHISQ.DIST|the chance on the chi-squared curve, from the left
CHISQ.DIST.RT|the chance on the chi-squared curve, from the right
CHISQ.INV|the chi-squared value with this chance below it
CHISQ.INV.RT|the chi-squared value with this chance above it
F.DIST|the chance on the F curve, from the left
F.DIST.RT|the chance on the F curve, from the right
F.INV|the F value with this chance below it
F.INV.RT|the F value with this chance above it
BINOM.DIST|the chance of so many hits in so many tries
BINOM.INV|the fewest hits that make you this sure
POISSON.DIST|the chance of so many events, when you know the average
EXPON.DIST|the chance of waiting this long for the next one
GAMMA.DIST|the chance on the gamma curve
GAMMA.INV|the value on the gamma curve with this chance below it
GAMMA|the gamma function, a factorial for any number
GAMMALN|the logarithm of the gamma function
BETA.DIST|the chance on the beta curve
BETA.INV|the value on the beta curve with this chance below it
WEIBULL.DIST|the chance a thing has worn out by now
LOGNORM.DIST|the chance on a curve whose logarithm is a bell
LOGNORM.INV|the value on that curve with this chance below it
HYPGEOM.DIST|the chance of so many hits, drawn without putting back
NEGBINOM.DIST|the chance of so many misses before so many hits
CONFIDENCE.NORM|how far either side of the mean the truth should fall
CONFIDENCE.T|the same, for a small sample
ERF|the error function
ERFC|one less the error function
STANDARDIZE|how many spreads from the average it is
FISHER|the Fisher transformation of a correlation
FISHERINV|the way back from it
DEVSQ|the sum of the squared distances from the mean
SKEW|how lopsided a sample is
SKEW.P|how lopsided everyone is
KURT|how heavy the ends are, beside a bell curve
COVARIANCE.P|how two lists move together, for everyone
COVARIANCE.S|how two lists move together, for a sample
STEYX|how far the points lie from the best straight line
TRIMMEAN|the mean, with the highest and lowest left out
PERCENTILE.EXC|the value at a share, the very ends left out
QUARTILE.EXC|the value at each quarter, the very ends left out
PERCENTRANK|the share that lies below a value
PERCENTRANK.EXC|the same, the very ends left out
RANK.AVG|its place in order, ties sharing the middle place
MODE.MULT|every value that comes up most often
MAXA|the largest, with TRUE as 1 and words as 0
MINA|the smallest, with TRUE as 1 and words as 0
STDEVA|the spread of a sample, with words as 0
STDEVPA|the spread of everyone, with words as 0
VARA|the variance of a sample, with words as 0
VARPA|the variance of everyone, with words as 0
PROB|the chance of falling between two values
T.TEST|the chance that two means differ only by luck
F.TEST|the chance that two spreads differ only by luck
Z.TEST|the chance that a mean differs only by luck
CHISQ.TEST|the chance that counts differ from what was expected only by luck
LINEST|the slope and the start of the best straight line
LOGEST|the figures of the best growing curve
COT|the cotangent of an angle
SEC|the secant of an angle
CSC|the cosecant of an angle
COTH|the hyperbolic cotangent
SECH|the hyperbolic secant
CSCH|the hyperbolic cosecant
ACOT|the angle that has this cotangent
ACOTH|the number that has this hyperbolic cotangent
ASINH|the number that has this hyperbolic sine
ACOSH|the number that has this hyperbolic cosine
ATANH|the number that has this hyperbolic tangent
SQRTPI|the square root of so many times pi
COMBINA|ways to choose so many, when one may come up again
PERMUTATIONA|ways to choose so many in order, when one may come up again
FACTDOUBLE|the number times every second number beneath it
MULTINOMIAL|ways to share things out into groups of these sizes
SERIESSUM|adds up a power series
SUMX2MY2|adds up the squares of one list less the squares of the other
SUMX2PY2|adds up the squares of both lists
SUMXMY2|adds up the squares of the differences
BASE|writes a number in another base, 2 to 36
DECIMAL|reads a number written in another base
ARABIC|reads a Roman numeral|=ARABIC("MCMXII")
CEILING.PRECISE|up to a step, whatever the sign
FLOOR.PRECISE|down to a step, whatever the sign
AGGREGATE|a sum, a mean or the like, leaving out errors or hidden rows
BIN2DEC|binary to an ordinary number
DEC2BIN|an ordinary number to binary
BIN2OCT|binary to octal
BIN2HEX|binary to hexadecimal
OCT2DEC|octal to an ordinary number
DEC2OCT|an ordinary number to octal
OCT2BIN|octal to binary
OCT2HEX|octal to hexadecimal
HEX2DEC|hexadecimal to an ordinary number
DEC2HEX|an ordinary number to hexadecimal
HEX2BIN|hexadecimal to binary
HEX2OCT|hexadecimal to octal
BITAND|the bits that both numbers have
BITOR|the bits that either number has
BITXOR|the bits that only one of them has
BITLSHIFT|moves the bits to the left
BITRSHIFT|moves the bits to the right
DELTA|1 when two numbers are the same, or 0
GESTEP|1 when a number reaches a step, or 0
COMPLEX|makes a complex number
IMREAL|its real part
IMAGINARY|its imaginary part
IMABS|its size
IMARGUMENT|its angle
IMCONJUGATE|its mirror image across the real line
IMEXP|e to the power of a complex number
IMSQRT|the square root of a complex number
IMLN|the natural logarithm of a complex number
IMSIN|the sine of a complex number
IMCOS|the cosine of a complex number
IMPOWER|a complex number to a power
IMSUB|one complex number less another
IMDIV|one complex number divided by another
IMSUM|adds complex numbers
IMPRODUCT|multiplies complex numbers
CUMIPMT|the interest paid between two payments of a loan
CUMPRINC|how much of a loan is paid off between two payments
MIRR|the yearly return, when what comes in is put to work at another rate
NOMINAL|the stated yearly rate behind a true one
SYD|what a thing loses, a little less each year
DB|what a thing loses, the same share each year
VDB|what a thing loses between any two times
DOLLARDE|a price in fractions, as a decimal
DOLLARFR|a decimal price, in fractions
PDURATION|how long until a sum has grown to another
RRI|the yearly growth between two amounts|=RRI(5,1000,1400)
ISPMT|the interest in one payment, when equal parts are paid off
FVSCHEDULE|what a sum grows to when the rate changes
DAYS360|days between two dates, in a year of twelve thirty-day months
NETWORKDAYS.INTL|working days between two dates, with your own weekend
WORKDAY.INTL|the date so many working days on, with your own weekend
DSUM|adds up a column, for the rows that fit a small table of tests
DAVERAGE|the mean of a column, for the rows that fit
DMAX|the largest in a column, for the rows that fit
DMIN|the smallest in a column, for the rows that fit
DCOUNT|how many numbers in a column, for the rows that fit
DCOUNTA|how many filled cells in a column, for the rows that fit
DPRODUCT|multiplies a column, for the rows that fit
DSTDEV|the spread of a column, as a sample, for the rows that fit
DSTDEVP|the spread of a column, as everyone, for the rows that fit
DVAR|the variance of a column, as a sample, for the rows that fit
DVARP|the variance of a column, as everyone, for the rows that fit
DGET|the one value in a column that fits
ERROR.TYPE|which error it is, as a number
SHEET|the number of a sheet, from the left
SHEETS|how many sheets there are
ISREF|is it the address of a cell
PRICE|what a bond costs, for each hundred of its face|=PRICE(A2,B2,5%,4.5%,100,2)
YIELD|what a bond earns a year at the price paid for it|=YIELD(A2,B2,5%,98.5,100,2)
DURATION|how long, on average, until a bond has paid its money back
MDURATION|how much a bond's price moves when its yield does
ACCRINT|the interest a bond has built up since it was issued
ACCRINTM|the interest built up by a bond that pays it all at the end
DISC|the discount a security is sold at, as a yearly rate
INTRATE|the yearly rate earned on money put in once and taken out once
YIELDDISC|what a discounted security earns a year
PRICEDISC|the price of a security sold at a discount
RECEIVED|what comes back at the end from a discounted security
PRICEMAT|the price of a security that pays its interest at the end
YIELDMAT|what a security that pays its interest at the end earns a year
TBILLPRICE|the price of a treasury bill, for each hundred
TBILLYIELD|what a treasury bill earns a year
TBILLEQ|what a treasury bill earns, said as a bond would say it
AMORLINC|one period of a thing's loss of value, the French way, in equal parts
AMORDEGRC|one period of a thing's loss of value, the French way, faster at first
ODDFPRICE|the price of a bond whose first period is longer or shorter than the rest
ODDFYIELD|what a bond with an odd first period earns a year
ODDLPRICE|the price of a bond whose last period is longer or shorter than the rest
ODDLYIELD|what a bond with an odd last period earns a year
IMTAN|the tangent of a complex number
IMCOT|the cotangent of a complex number
IMSEC|the secant of a complex number
IMCSC|the cosecant of a complex number
IMSINH|the hyperbolic sine of a complex number
IMCOSH|the hyperbolic cosine of a complex number
IMSECH|the hyperbolic secant of a complex number
IMCSCH|the hyperbolic cosecant of a complex number
IMLOG10|the logarithm to base 10 of a complex number
IMLOG2|the logarithm to base 2 of a complex number
BINOM.DIST.RANGE|the chance that the number of successes falls between two figures|=BINOM.DIST.RANGE(60,0.75,45,50)
LEFTB|the first bytes of the words, where some letters count as two
RIGHTB|the last bytes of the words, where some letters count as two
MIDB|bytes out of the middle of the words
REPLACEB|puts other words in place of some bytes
PHONETIC|how Japanese words are read, where the cell says so
INFO|something about the workbook and the program it is open in|=INFO("numfile")
FILTERXML|picks pieces out of XML by their path|=FILTERXML(A1,"//name")
UNICHAR|the letter with this Unicode number|=UNICHAR(9731)
UNICODE|the Unicode number of the first letter
BETADIST|the chance of a share being at most this, by the beta distribution
LOGNORMDIST|the chance of a figure being at most this, when its logarithm is normal
HYPGEOMDIST|the chance of so many hits in a sample drawn without putting any back
NEGBINOMDIST|the chance of so many failures before the hits you want
TRUNC|cuts the decimals off, without rounding|=TRUNC(B2,1)`;T.split("\n").forEach(function(l){var p=l.split("|");X.said[p[0]]=p[1];if(p[2])X.shown[p[0]]=p[2]});var EX={SUM:"=SUM(B2:B20)",AVERAGE:"=AVERAGE(B2:B20)",COUNT:"=COUNT(B2:B20)",COUNTA:"=COUNTA(A2:A20)",MAX:"=MAX(B2:B20)",MIN:"=MIN(B2:B20)",COUNTIF:'=COUNTIF(A2:A50,"Food")',PMT:"=PMT(5%/12,300,-250000)",MATCH:"=MATCH(E2,A2:A50,0)",TEXT:'=TEXT(A2,"mmm d, yyyy")',UNIQUE:"=UNIQUE(A2:A50)",LET:"=LET(tax,B2*13%,B2+tax)",LAMBDA:"=LAMBDA(x,x*2)(B2)",MAP:"=MAP(B2:B9,LAMBDA(x,x*2))",SUMPRODUCT:"=SUMPRODUCT(B2:B9,C2:C9)",SUBTOTAL:"=SUBTOTAL(9,B2:B50)",EOMONTH:"=EOMONTH(A2,0)",AND:"=AND(B2>0,B2<100)",OR:'=OR(A2="Yes",A2="Maybe")',MOD:"=MOD(A2,7)",MROUND:"=MROUND(B2,0.05)",CONVERT:'=CONVERT(B2,"mi","km")',PROPER:"=PROPER(A2)",LEN:"=LEN(A2)",TRIM:"=TRIM(A2)",TRANSPOSE:"=TRANSPOSE(A1:C9)",GROUPBY:"=GROUPBY(A2:A50,B2:B50,SUM)",MEDIAN:"=MEDIAN(B2:B20)"};for(var k in EX)X.shown[k]=EX[k];if(typeof window!=="undefined")window.kajaSheetsWords=X.said;X.aka={PRICE:"bond price",YIELD:"bond yield",TBILLYIELD:"treasury bill",PMT:"monthly payment on a loan mortgage installment repayment",IPMT:"loan interest part of a payment",PPMT:"principal part of a payment",FV:"future value savings compound interest",PV:"present value",NPV:"net present value",IRR:"internal rate of return",RRI:"growth rate cagr yearly growth",EFFECT:"annual percentage yield apy",NOMINAL:"annual percentage rate apr",CUMIPMT:"total loan interest",SLN:"straight line depreciation",DB:"declining balance depreciation",DDB:"double declining depreciation",AVERAGE:"average mean",STDEV:"standard deviation","STDEV.S":"standard deviation","STDEV.P":"standard deviation population",VAR:"variance",CORREL:"correlation",PERCENTILE:"percentile",COUNTIF:"count cells with count how many have",SUMIF:"sum if add up only some rows",SUMIFS:"sum if several conditions",VLOOKUP:"look up a price in a table find a value",XLOOKUP:"look up a price in a table find a value",MATCH:"position in a list",LEFT:"first letters",RIGHT:"last letters",MID:"substring middle letters",UPPER:"uppercase capital letters",LOWER:"lowercase small letters",PROPER:"title case",LEN:"length how many letters characters",TRIM:"remove extra spaces",TEXTSPLIT:"split words text",TEXTJOIN:"join words together combine concatenate merge text",CONCAT:"join words together combine merge text",SUBSTITUTE:"find and replace text",TODAY:"current date",NOW:"current time",DATEDIF:"age in years difference between dates",DAYS:"how many days between two dates difference",NETWORKDAYS:"working days business days between dates",WORKDAY:"business days from a date",WEEKDAY:"day of the week",EDATE:"add months to a date",EOMONTH:"end of the month",RANDBETWEEN:"random number dice",RAND:"random number",RANDARRAY:"random numbers",UNIQUE:"distinct each value once without duplicates",ROUND:"round to two decimals",ROUNDUP:"round up",ROUNDDOWN:"round down truncate",MROUND:"round to nearest five",CONVERT:"convert units miles kilometres km feet metres pounds kilograms celsius fahrenheit cups",RANK:"ranking place",SUBTOTAL:"total of what is showing",TRANSPOSE:"swap rows and columns",IFERROR:"hide errors",ISBLANK:"is empty",HYPERLINK:"link",SQRT:"square root",POWER:"to the power exponent",ABS:"absolute value",MOD:"remainder",GCD:"greatest common divisor",LCM:"least common multiple",PI:"pi circle",MEDIAN:"median middle",MODE:"mode most common",LARGE:"top second largest",SMALL:"second smallest",FORECAST:"predict",TREND:"trend line predict","FORECAST.ETS":"seasonal forecast predict",REGEXEXTRACT:"regular expression",GROUPBY:"summarise totals by",PIVOTBY:"pivot",SEQUENCE:"list of numbers series",INDIRECT:"reference from text",CHOOSE:"pick by number"};X.sign=function(n){return String(X.help[n]||n+"( )").split(" \u2014 ")[0]};X.tell=function(n){var h=String(X.help[n]||"").split(" \u2014 ")[1],o=X.old&&X.old[n];return h||X.said[n]||(o?X.said[o]||String(X.help[o]||"").split(" \u2014 ")[1]:"")||""};X.example=function(n){var o=X.old&&X.old[n],e=X.shown[n]||(o&&X.shown[o]?X.shown[o].replace(o+"(",n+"("):"");return e||""}})();
