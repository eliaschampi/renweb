<script lang="ts">
	import Mail from '@lucide/svelte/icons/mail';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Phone from '@lucide/svelte/icons/phone';
	import User from '@lucide/svelte/icons/user';
	import { Fact, Facts } from '@renui/svelte';
</script>

<Facts>
	<Fact icon={User} label="Customer" value="Ana Torres" />
	<Fact icon={Mail} label="Email" value="ana@example.com" />
	<Fact icon={Phone} label="Phone" value="+51 900 000 000" />
	<Fact icon={MapPin} label="City" value="Cusco" />
</Facts>
