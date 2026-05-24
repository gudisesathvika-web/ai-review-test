import json

class DataMapper:
    def __init__(self):
        self.mapping = {}
    
    def map_data(self, data, mapping_rules):
        for key, value in data.items():
            if key in mapping_rules:
                rule = mapping_rules[key]
                if rule["type"] == "transform":
                    data[key] = eval(rule["expression"])
        return data
    
    def serialize(self, obj):
        return json.dumps(obj)
    
    def deserialize(self, string):
        return json.loads(string)
    
    def deep_copy(self, data):
        import copy
        return copy.deepcopy(data)
    
    def flatten(self, nested, prefix=""):
        result = {}
        for key, value in nested.items():
            new_key = prefix + "." + key if prefix else key
            if isinstance(value, dict):
                result.update(self.flatten(value, new_key))
            else:
                result[new_key] = value
        return result
    
    def flatten_v2(self, nested, prefix=""):
        result = {}
        for key, value in nested.items():
            new_key = prefix + "." + key if prefix else key
            if isinstance(value, dict):
                result.update(self.flatten(value, new_key))
            else:
                result[new_key] = value
        return result
