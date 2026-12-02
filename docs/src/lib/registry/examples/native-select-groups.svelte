<script lang="ts">
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";

	let {
		sales = "Sales",
		devops = "DevOps",
		backend = "Backend",
		frontend = "Frontend",
		salesRep = "Sales Rep",
		department = "Department",
		operations = "Operations",
		engineering = "Engineering",
		salesDirector = "Sales Director",
		accountManager = "Account Manager",
		productManager = "Product Manager",
		customerSupport = "Customer Support",
		selectDepartment = "Select department",
		operationsManager = "Operations Manager",
	} = $props();
</script>

<NativeSelect.Root aria-label={department}>
	<NativeSelect.Option value="">{selectDepartment}</NativeSelect.Option>
	<NativeSelect.OptGroup label={engineering}>
		<NativeSelect.Option value="frontend">{frontend}</NativeSelect.Option>
		<NativeSelect.Option value="backend">{backend}</NativeSelect.Option>
		<NativeSelect.Option value="devops">{devops}</NativeSelect.Option>
	</NativeSelect.OptGroup>
	<NativeSelect.OptGroup label={sales}>
		<NativeSelect.Option value="sales-rep">{salesRep}</NativeSelect.Option>
		<NativeSelect.Option value="account-manager">{accountManager}</NativeSelect.Option>
		<NativeSelect.Option value="sales-director">{salesDirector}</NativeSelect.Option>
	</NativeSelect.OptGroup>
	<NativeSelect.OptGroup label={operations}>
		<NativeSelect.Option value="support">{customerSupport}</NativeSelect.Option>
		<NativeSelect.Option value="product-manager">{productManager}</NativeSelect.Option>
		<NativeSelect.Option value="ops-manager">{operationsManager}</NativeSelect.Option>
	</NativeSelect.OptGroup>
</NativeSelect.Root>
