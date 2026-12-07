import{j as t}from"./iframe-CjYVgOKQ.js";import{I as m}from"./index-CZwQdxRP.js";import{A as n}from"./index-BA9_5naN.js";import{U as o,h as p}from"./index-BWfOziND.js";import{G as a}from"./index-xan-Fk2j.js";import{T as d}from"./index-BJn3C7fJ.js";import{L as s}from"./ListItemAvatar-BtCjXXQf.js";import{L as c,a as l}from"./ListItemText-BnP8HdzU.js";import{L as u}from"./ListItem-BX4I7Y8t.js";import{L}from"./ListItemButton-D6h_PvTX.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-CFogPSUv.js";import"./memoTheme-DXDbR1Ob.js";import"./styled-1ZXil9aj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-Ir5SGJsO.js";import"./useTimeout-jLKso5Bg.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useForkRef-D9KCI3Zz.js";import"./useEventCallback-DacZV53I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BWOMZEOb.js";import"./Tooltip-CUqNkbjo.js";import"./useTheme-DEUnZF1R.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useControlled-BOyp7n4s.js";import"./getReactElementRef-BwOAlnri.js";import"./Portal-DwzLTAwH.js";import"./utils-VSzR6mJa.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-By21_Xj5.js";import"./Button-Bvrql1s5.js";import"./index-BenXQbm5.js";import"./index-CjjaFTkK.js";import"./___vite-browser-external_commonjs-proxy-D1m3cdm1.js";import"./index-CY8VLdQ2.js";import"./Avatar-D3QvP3Bv.js";import"./createSvgIcon-COjD8Sl0.js";import"./SvgIcon-CU-JQjQx.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-DZWtj9Ce.js";import"./Grid-DHiHyyxl.js";import"./isMuiElement-CeT7eBh4.js";import"./styled-E0bSmdYt.js";import"./Stack-ANgzKhd0.js";import"./Container-CW8dvNop.js";import"./Typography-BAZEBjqZ.js";import"./List-CJqocMSl.js";import"./ListItemText-5fBg6zWe.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-Dyhs4qwq.js";import"./ListItemButton-D_s5doLF.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};
