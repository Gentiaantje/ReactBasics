import { Center, Heading, Text, Image, Box, Flex, Grid, Input} from '@chakra-ui/react';
import { data } from '../utils/data';
import { Tag } from '../components/RecipePage';
import {  } from '@chakra-ui/icons';
import { useState, useEffect } from 'react';

export const RecipeListPage = ({clickFn, selectedRecipe }) => {
  const [appel, appelinstellen]= useState ("")
  const [ gevondenRecepten, zoekRecept]= useState (data.hits)
  useEffect(() => {}, [ selectedRecipe ]);

  console.log(data.hits);
  console.log("appel", appel)
  console.log("gevondenRecepten", gevondenRecepten)
  
  const zoekFunctie = (event) => {
    console.log("event:", event.target.value)
    appelinstellen(event.target.value)
    filterFunctie(event.target.value)
  };

  const filterFunctie = (zoekwaarde) => {
    console.log("zoekwaarde:", zoekwaarde)
    console.log("data.hits.recipe", data.hits.recipe)
    const gefilterd = data.hits.filter((item) =>
      // console.log("item.recipe.label", item.recipe.label)
    item.recipe.label.toLowerCase().includes(zoekwaarde.toLowerCase())
      );
      console.log("gefilterd", gefilterd)
      zoekRecept(gefilterd);
  };

return (
  <Center flexDir="column" bg="lightgreen" >
      {/* <RecipeListPage clickFn={clickFn} item={item} key={item.id} /> */}
<Input type="text" name="name" value= {appel} onChange={zoekFunctie} />

  <Grid
    templateColumns="repeat(auto-fit, minmax(300px, 1fr)) " 
    gap={4} 
    w="100%"
    p={5}
    minH="100vh"
  >
      {gevondenRecepten.map(({ recipe }) => {
        
console.log("recept:", recipe)

return(
    
      <Box boxSize= "300px" height="100%"bg= "blue.100"
      borderRadius="lg"onClick={() => clickFn(recipe)} >
        
        <Image src={recipe.image}
          objectFit={'cover'}
          borderRadius= "lg"
          border='2px' 
          borderColor='blue.300'        
          height={200}
          width={300}/>

        <Text> name: {recipe.label} </Text>
        <Text> dish: {recipe.dishType}</Text>

        <Text> diet: {recipe.dietLabel}</Text> 
        
        <Flex gap={2}>
              {recipe.dietLabels.map((dietLabels) => (
                <Tag key={dietLabels} size="md">
                  {dietLabels}
                </Tag>
                ))}
               </Flex>

        {/* <Text>Cautions:</Text> */}

        <Flex gap={2}>
                {recipe.cautions.map((cautions) => (
                    <Tag key={cautions} size="md">
                       {cautions}
                    </Tag>
                  ))}
              </Flex>

            <Text>Healthlabels:</Text>   

                <Flex gap={2}>
                {recipe.healthLabels.filter((healthLabel) => ['Kosher','Vegan','Vegetarian','Gluten-Free'].includes(healthLabel)).map((healthLabels) => (
                    <Tag key={healthLabels} size="md">
                       {healthLabels}
                    </Tag>
                  ))}
                </Flex>
               
        </Box>
      )
      })}
      </Grid>
    </Center>
   
   );
};

