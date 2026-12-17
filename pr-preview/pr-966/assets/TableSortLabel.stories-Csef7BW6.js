import{r as d,j as e}from"./iframe-8FkEcT6I.js";import{T as i}from"./TableSortLabel-KHQVTsp4.js";import{G as r}from"./index-ziW4p0Ih.js";import"./preload-helper-PPVm8Dsz.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./memoTheme-C2F4pzxA.js";import"./styled-BDaoPkeP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Box-Cta2HApz.js";import"./visuallyHidden-Dan1xhjv.js";import"./TableSortLabel-DpItCLOv.js";import"./createSvgIcon-D8Guzyzh.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useForkRef-Bknt8_UT.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useEventCallback-DQQJtGv7.js";import"./isFocusVisible-B8k4qzLc.js";import"./Grid-VARx5U3o.js";import"./useTheme-BVZYpPN7.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-WYZz314j.js";import"./Stack-XJHtI-zf.js";import"./Container-BY1_CIf8.js";const q={title:"Components/Table/TableSortLabel",component:i,tags:["autodocs"],args:{children:"TableSortLabel content"}},n={render:o=>{const[s,a]=d.useState();return e.jsx(i,{active:!!s,direction:s,onClick:()=>a(s==="asc"?"desc":"asc"),...o})}},t={render:()=>e.jsxs(r,{container:!0,spacing:1,children:[e.jsx(r,{size:{xs:3},children:"Default"}),e.jsx(r,{size:{xs:9},children:e.jsx(i,{children:"Column Header"})}),e.jsx(r,{size:{xs:3},children:"Active Undefined"}),e.jsx(r,{size:{xs:9},children:e.jsx(i,{active:!0,children:"Column Header"})}),e.jsx(r,{size:{xs:3},children:"Active Ascending"}),e.jsx(r,{size:{xs:9},children:e.jsx(i,{active:!0,direction:"asc",children:"Column Header"})}),e.jsx(r,{size:{xs:3},children:"Active Descending"}),e.jsx(r,{size:{xs:9},children:e.jsx(i,{active:!0,direction:"desc",children:"Column Header"})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: (args: TableSortLabelProps) => {
    type Order = 'asc' | 'desc' | undefined;
    const [order, setOrder] = useState<Order>();
    return <TableSortLabel active={!!order} direction={order} onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')} {...args} />;
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={1}>
      <Grid size={{
      xs: 3
    }}>Default</Grid>
      <Grid size={{
      xs: 9
    }}>
        <TableSortLabel>Column Header</TableSortLabel>
      </Grid>
      <Grid size={{
      xs: 3
    }}>Active Undefined</Grid>
      <Grid size={{
      xs: 9
    }}>
        <TableSortLabel active>Column Header</TableSortLabel>
      </Grid>
      <Grid size={{
      xs: 3
    }}>Active Ascending</Grid>
      <Grid size={{
      xs: 9
    }}>
        <TableSortLabel active direction="asc">
          Column Header
        </TableSortLabel>
      </Grid>
      <Grid size={{
      xs: 3
    }}>Active Descending</Grid>
      <Grid size={{
      xs: 9
    }}>
        <TableSortLabel active direction="desc">
          Column Header
        </TableSortLabel>
      </Grid>
    </Grid>
}`,...t.parameters?.docs?.source}}};const w=["_TableSortLabel","_Variants"];export{n as _TableSortLabel,t as _Variants,w as __namedExportsOrder,q as default};
