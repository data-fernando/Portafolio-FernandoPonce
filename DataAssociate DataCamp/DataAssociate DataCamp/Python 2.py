# -*- coding: utf-8 -*-
"""
Created on Tue Oct 21 10:38:03 2025

@author: pc
"""

# Import pandas as pd
import pandas as pd

# Fix import by including index_col
#primera columna es para el titulo
cars = pd.read_csv('DataSets/cars.csv',index_col=0)

# Print out cars
print(cars)


# Print out country column as Pandas Series
#dentro de una [] se refiere a una serie
print("imprimir una serie")
print(cars["country"])
print(type(cars["country"]))
# Print out country column as Pandas DataFrame
#dentro de un [[]] se refiere a un dataframe
print("imprimir un dataframe")
print(cars[["country"]])
print(type(cars[["country"]]))

# Print out DataFrame with country and drives_right columns
print(cars.loc[:,["country","drives_right"]])

print("\n ILOC  es para hacer lo mismo pero recibe un entero")
print(cars.iloc[1])
print(type(cars.iloc[1]))
print(cars.iloc[[1]])
print(type(cars.iloc[[1]]))

